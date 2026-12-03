const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});

const getListingCoordinates = (listing) => {
    const coordinates = listing.geometry && listing.geometry.coordinates;
    return Array.isArray(coordinates)
        && coordinates.length === 2
        && coordinates.every(Number.isFinite)
        ? coordinates
        : null;
};



module.exports.index = async (req, res) => {
    let { category, search } = req.query;

    let filter = {};

    if (category) {
        filter.category = category;
    }

    if (search) {
        filter.$or = [
            { title: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } }
        ];
    }

    let allListings = await Listing.find(filter);

    res.render("listings/index.ejs", { allListings, category, search });
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let {id} = req.params;
    let listing = await Listing.findById(id).populate({path:"reviews", populate: {path: "author"}}).populate("owner");
    if(!listing){
        req.flash("error", "Listing you requested for does not exists");
        return res.redirect("/listings");
    }
    let coordinates = getListingCoordinates(listing);
    if (!coordinates) {
        const query = [listing.location, listing.country].filter(Boolean).join(", ");
        if (query) {
            const response = await geocodingClient.forwardGeocode({
                query,
                limit: 1
            }).send();
            const feature = response.body.features[0];
            if (feature) {
                listing.geometry = feature.geometry;
                await listing.save();
                coordinates = getListingCoordinates(listing);
            }
        }
    }
    res.render("listings/show.ejs", {listing, coordinates});
};

module.exports.createListing = async (req, res) => {
    let response = await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1
    })
    .send()

    let url = req.file.path;
    let filename = req.file.filename;
    let listing = req.body.listing;
    let newListing = new Listing(listing)
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    newListing.geometry = response.body.features[0].geometry;
    await newListing.save();
    req.flash("success", "Listing created successfully");
    res.redirect("/listings");
};

module.exports.renderEditForm = async(req, res) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing you requested for does not exists");
        return res.redirect("/listings");
    }

    let origianlImageUrl = listing.image.url;
    originalImageUrl = origianlImageUrl.replace("/upload", "/upload/h_300");

    res.render("listings/edit.ejs", {listing, originalImageUrl});
};

module.exports.updateListing = async (req, res, next) => {
    let {id} = req.params;    
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing});

    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();

    }
    req.flash("success", "Listing Updated successfully");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log("DELETED:")
    console.log(deletedListing);
    req.flash("success", "Listing Deleted");
    res.redirect("/listings");
};
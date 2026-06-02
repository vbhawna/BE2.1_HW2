const express = require("express");
const app = express();

const { initializeDatabase } = require("./db/db.connect");
const Hotel = require("./models/hotel.models");

app.use(express.json());

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

initializeDatabase();


// const newHotel = {
//   name: "New Hotel 3",
//   category: "Resort",
//   location: "12 Main Road, Anytown",
//   rating: 4.0,
//   reviews: [],
//   website: "https://sunset-example.com",
//   phoneNumber: "+1299655890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "11:00 AM",
//   amenities: ["Room Service", "Horse riding", "Boating", "Kids Play Area", "Bar"],
//   priceRange: "$$$$ (61+)",
//   reservationsNeeded: true,
//   isParkingAvailable: true,
//   isWifiAvailable: true,
//   isPoolAvailable: true,
//   isSpaAvailable: true,
//   isRestaurantAvailable: true,
//   photos: ["https://example.com/hotel2-photo1.jpg", "https://example.com/hotel2-photo2.jpg"],
// };

async function createHotel(newHotel) {
    try {
        const hotel = new Hotel(newHotel);
        const saveHotel = await hotel.save();
        return saveHotel
    } catch(error) { throw error }
}

// createHotel(newHotel);
app.post("/hotels", async (req, res) => {
    try {
        const savedHotel = await createHotel(req.body);
        res.status(201).json({ message: "Hotel added successfully.", hotel: savedHotel});
    } catch(error) {
        res.status(500).json({ error: "Failed to add hotel."});
    }
})

// Create a function to read all hotels from the database.

async function readAllHotels() {
    try{
        const allHotels = await Hotel.find();
        return (allHotels);
    }catch(error) {
        console.log(error);
    }
}

// readAllHotels();
app.get("/hotels", async (req, res) => {
    try {
        const hotels = await readAllHotels();
        if(hotels.length != 0) {
            res.json(hotels);
        } else {
            res.status(404).json({ error: "No hotels found." });
        }
    } catch(error) {
        res.status(500).json({error: "Failed to fetch hotels."})
    }
})


// Create a function to read a hotel by its name ("Lake View").

async function readHotelByName(hotelName) {
    try{
        const HotelByName = await Hotel.findOne({name: hotelName});
        return ("hotel by its name (Lake View)", HotelByName);
    }catch(error) {
        console.log(error);
    }
}

// readHotelByName("Lake View");
app.get("/hotels/:hotelName", async (req, res) => {
    try {
        const hotel = await readHotelByName(req.params.hotelName);
        if(hotel) {
            res.json(hotel);
        } else {
            res.status(404).json({ error: "Hotel not found."})
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to fetch hotels." });
    }
})

// Create a function to read all hotels which offers parking space

async function readAllHotelsWithParking(offersParking) {
    try {
        const hotelsWithParking = await Hotel.find({isParkingAvailable: offersParking});
        console.log("hotels which offers parking space", hotelsWithParking);
    }catch(error) {
        console.log(error);
    }
}

// readAllHotelsWithParking(true);

// Create a function to read all hotels which has restaurant available

async function readAllHotelsWithRestaurants(restaurant) {
    try {
        const hotelsWithRest = await Hotel.find({isRestaurantAvailable: restaurant});
        console.log("hotels which has restaurant available", hotelsWithRest);
    }catch(error) {
        console.log(error)
    }
}

// readAllHotelsWithRestaurants(true);

// Create a function to read all hotels by category ("Mid-Range").

async function readMidRangeHotels(range) {
    try {
        const midRangeHotels = await Hotel.find({category: range});
        console.log("all hotels by category (Mid-Range)", midRangeHotels);
    } catch(error) {
        console.log(error)
    }
}

// readMidRangeHotels("Mid-Range");

// Create a function to read all hotels by price range ("$$$$ (61+)"). 
async function readPriceRangeHotels(range) {
    try {
        const priceRangeHotels = await Hotel.find({priceRange: range});
        console.log("all hotels by price range ($$$$ (61+)", priceRangeHotels);
    } catch(error) {
        console.log(error)
    }
}

// readPriceRangeHotels("$$$$ (61+)");

// Create a function to read all hotels with 4.0 rating

async function readHotelsWithFourRatings(rating) {
    try {
        const hotelsWithFourRating = await Hotel.find({rating: rating});
        return ("Create a function to read all hotels with 4.0 rating: ", hotelsWithFourRating);
    } catch(error) {
        console.log(error);
    }
}

// readHotelsWithFourRatings(4.0);
app.get("/hotels/rating/:hotelRating", async (req, res) => {
    try {
        const hotels = await readHotelsWithFourRatings(req.params.hotelRating);
        if(hotels.length != 0) {
            res.json(hotels);
        } else {
            res.status(404).json({ error: "No hotels found."});
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch hotels."});
    }
})

// Create a function to read a hotel by phone number ("+1299655890")
async function readHotelByPhone(phone) {
    try {
        const hotelByPhone = await Hotel.findOne({phoneNumber: phone});
        return ("hotel by phone number (+1299655890)", hotelByPhone);
    }catch(error) {
        console.log(error)
    }
}

// readHotelByPhone("+1299655890");
app.get("/hotels/directory/:phoneNumber", async (req, res) => {
    try {
        const hotels = await readHotelByPhone(req.params.phoneNumber);
        if(hotels.length != 0) {
            res.json(hotels);
        } else {
            res.status(404).json({ error: "No hotels found." });
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to fetch hotels." });
    }
})


async function readHotelByCategory(category) {
    try {
        const hotels = await Hotel.find({ category: category})
        return hotels;
    } catch(error) {
        console.log(error);
    }
}

app.get("/hotels/category/:hotelCategory", async (req, res) => {
    try {
        const hotels = await readHotelByCategory(req.params.hotelCategory);
        if(hotels.length != 0) {
            res.json(hotels);
        } else {
            res.status(404).json({ error: "No hotels found."})
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to fetch hotels."});
    }
})
// BE2.3_HW2
// 1. Create a function that accepts a hotel ID and an object with updated data, and updates the hotel data with the provided ID. 
// Take the _id of the hotel from your database which has the name Lake View and update its checkOutTime to 11 AM. Console the updated hotel.

async function updateHotel(hotelId, dataToUpdate) {
    try{
        const updatedHotel = await Hotel.findByIdAndUpdate(hotelId, dataToUpdate, { returnDocument: 'after' });
        return (updatedHotel);
    }catch(error) {
        console.log("Error in updating data by ID:", error);
    }
}
// updateHotel("69f694a8822d29f3e528b4ed", { checkOutTime: "11:00 AM"});
app.post("/hotels/:hotelId", async (req, res) => {
    try {
        const updatedHotel = await updateHotel(req.params.hotelId, req.body)
        if(updatedHotel) {
            res.status(200).json({ message: "Updated Hotel data successfully.", hotel: updatedHotel });
        } else {
            res.status(404).json({ error: "Hotel not found. " });
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to update hotel data. " });
    }
})

// 2. Create a function that accepts a hotel name and an object with updated data, and updates the hotel data. Take the hotel which has 
// the name "Sunset Resort" and update its rating to 4.2. Console the updated hotel.

async function updateHotelData(name, dataToUpdate) {
    try{
        const updatedHotel = await Hotel.findOneAndUpdate({ name: name }, dataToUpdate, { returnDocument: 'after' });
        console.log(updatedHotel);
    }catch(error) {
        console.log("Error in updating data by Name:", error);
    }
}
// updateHotelData("Sunset Resort", { rating: 4.2 });

// 3. Create a function that accepts a hotel's phone number and an object with updated data, and updates the hotel data. Take the hotel 
// which has the phone number "+1299655890" and update its phone number  to "+1997687392". Console the updated hotel details.

async function updateHotelDetails(phone, dataToUpdate) {
    try{
        const updatedHotel = await Hotel.findOneAndUpdate({ phoneNumber: phone }, dataToUpdate, { returnDocument: 'after' });
        console.log(updatedHotel);
    }catch(error){
        console.log("Error in Updating data by Phone Number: ", error);
    }
}
// updateHotelDetails("+1299655890", { phoneNumber: "+1997687392" });

// BE2.4_HW2
// 1. Create a function deleteHotelById that accepts a hotel ID and deletes the hotel data from the db. Take any hotel id from your 
// database and delete the records of that hotel.

async function deleteHotelById(hotelId) {
    try{
        const deletedHotel = await Hotel.findByIdAndDelete(hotelId);
        return deletedHotel
    }catch(error){
        console.log("error in deleting Hotel by Id:", error);
    }
}
// deleteHotelById("69f5edf6139b57daa53fbec4");
app.delete("/hotels/:hotelId", async (req, res) => {
    try {
        const deletedHotel = await deleteHotelById(req.params.hotelId);
        if(deletedHotel) {
            res.status(200).json({ message: "Hotel deleted successfully." });
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to delete hotel." });
    }
})

// 2. Create a function deleteHotelByPhoneNumber that accepts a hotel's phone number and deletes the hotel data from the db. 
// Take any hotel phone number from your database and delete the records of that hotel.

async function deleteHotelByPhoneNumber(phone) {
    try{
        const deletedHotel = await Hotel.findOneAndDelete({ phoneNumber: phone });
        console.log("This hotel was deleted by Phone number:", deletedHotel);
    }catch(error){
        console.log("error in deleting Hotel by Phone Number:", error);
    }
}

// deleteHotelByPhoneNumber("+1299655890");

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
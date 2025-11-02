const mongoose = require('mongoose');
const express = require('express');
const HouseKeppingModel = require('./models/housekeepingmodel');
const RoomModel = require('./models/roomModel');
const InvoiceModel = require('./models/invoicemodel');
const BookingModel = require('./models/bookingmodel');
const AdditionalServicesModel = require('./models/additionalservices');
const GuestModel = require('./models/guestmodel');
const ComplaintModel = require('./models/complaintmodel');
const cors = require('cors');
const dbconnection = require('./config/dbconnection');
const app = express();
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
//middleware
app.use(cors());
app.use(express.json());
app.use('/uploads',express.static(path.join(__dirname,'uploads')));
//database connection
dbconnection();
//Guest Cruds

const storage =multer.diskStorage({
  destination:function(request,file,cb){
    cb(null,'./uploads')
  },
  filename:function(request,file,cb){
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random()*1E9);
    cb(null,Date.now()+'-'+uniqueSuffix +path.extname(file.originalname));
  }
})
const upload = multer({ storage });
app.post('/guests',upload.single("image"),async(request,response)=>{
try{
  const {fullName, cnicNo, email,  contactNumber, street, city, state, zipCode, country}=request.body;
  const hashedPassword = await bcrypt.hash(password,10);
const image = request.file ? request.file.path : null;

  await GuestModel.insertOne({
      fullName,
      profileImage:image,   
      email,
      cnicNo,
      contactNumber,
      address:{
        street, zipCode,
        country,
        
      city, 
      state,

      },
      password:hashedPassword,
      role

  });
  response.status(201).send({message:"Guest created successfully"});

}
catch(error){
  response.status(500).send({message:"Internal server error"});
}
})
app.get('/guests',async(request,response)=>{
  try {
    const guests = await GuestModel.find();
    response.status(200).json(guests);
    
  } catch (error) {
     response.status(500).json({message:error.message});
  }
})
app.delete('/guests/:id',async(request,response)=>{
  try {
    const{id}=request.params;
    await GuestModel.deleteOne({_id:id});
    response.status(200).send({message:"Guest deleted successfully"});
  } catch (error) {
    response.status(500).send({message:error.message });
  }
})
app.put('/guests/:id',upload.single("image"),async(request,response)=>{
  try {
    const{id}=request.params;
    const {fullName, cnicNo, email,  contactNumber, street, city, state, zipCode, country}=request.body;
    const hashedPassword = await bcrypt.hash(password,10);
   const image = request.file ? request.file.path : null;

    await GuestModel.updateOne({_id:id},{$set:{
      fullName,
      profileImage:image,   
      email,
      cnicNo,
      contactNumber,
      address:{
        street, zipCode,
        country,
        
      city, 
      state,

      },
      password:hashedPassword,
      role
    }});
    response.status(200).json({message:"Guest updated successfully"});
  } catch (error) {
    response.status(500).json({message:error.message });
  }
})
//Complaint Cruds

app.post('/complaints', async (request, response) => {
  try {
    const { room, requestedBy, requestedByType, requestType, description, status, assignedTo, scheduledDate, notes } = request.body;

    await ComplaintModel.insertOne({
      room,
      requestedBy,
      requestedByType,
      requestType,
      description,
      status,
      assignedTo,
      scheduledDate,
      notes,
    });
    response.status(201).send({ message: 'Complaint created successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.get('/complaints', async (request, response) => {
  try {
    const complaints = await ComplaintModel.find();
    response.status(200).send(complaints);
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.put('/complaints/:id', async (request, response) => {
  try {
    const { id } = request.params;
    const { room, requestedBy, requestedByType, requestType, description, status, assignedTo, scheduledDate, notes } = request.body;

    await ComplaintModel.updateOne(
      { _id: id },
      {
        $set: {
          room,
          requestedBy,
          requestedByType,
          requestType,
          description,
          status,
          assignedTo,
          scheduledDate,
          notes,
        },
      }
    );

    response.status(200).send({ message: 'Complaint updated successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.delete('/complaints/:id', async (request, response) => {
  try {
    const { id } = request.params;
    await ComplaintModel.deleteOne({ _id: id });
    response.status(200).send({ message: 'Complaint deleted successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.post('/bookings', async (request, response) => {
  try {
    const { guestFullname, room, bookedBy, checkInDate, checkOutDate, status, totalAmount, paymentStatus } = request.body;

    await BookingModel.insertOne({
      guestFullname,
      room,
      bookedBy,
      checkInDate,
      checkOutDate,
      status,
      totalAmount,
      paymentStatus,
    });

    response.status(201).json({ message: 'Booking created successfully' });
  } catch (error) {
    response.status(500).json({ message: 'Internal server error', error: error.message });
  }
});


app.get('/bookings', async (request, response) => {
  try {
    const bookings = await BookingModel.find();
    response.status(200).json(bookings);
  } catch (error) {
    response.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

app.put('/bookings/:id', async (request, response) => {
  try {
    const { id } = request.params;
    const { guestFullname, room, bookedBy, checkInDate, checkOutDate, status, totalAmount, paymentStatus } = request.body;

    await BookingModel.updateOne(
      { _id: id },
      {
        $set: {
          guestFullname,
          room,
          bookedBy,
          checkInDate,
          checkOutDate,
          status,
          totalAmount,
          paymentStatus,
        },
      }
    );

    response.status(200).json({ message: 'Booking updated successfully' });
  } catch (error) {
    response.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

app.delete('/bookings/:id', async (request, response) => {
  try {
    const { id } = request.params;
    await BookingModel.deleteOne({ _id: id });
    response.status(200).json({ message: 'Booking deleted successfully' });
  } catch (error) {
    response.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

//Invoice Cruds

app.post('/invoices', async (request, response) => {
  try {
    const {
      booking,
      guest,
      charges,
      subtotal,
      totalAmount,
      discount,
      finalAmount,
      paymentStatus,
      payments,
      invoiceDate,
      issuedBy
    } = request.body;

    await InvoiceModel.create({
      booking,
      guest,
      charges,
      subtotal,
      totalAmount,
      discount,
      finalAmount,
      paymentStatus,
      payments,
      invoiceDate,
      issuedBy
    });

    response.status(201).json({ message: "Invoice created successfully" });
  } catch (error) {
    response.status(500).json({ message: "Internal server error", error: error.message });
  }
});



app.get('/invoices', async (request, response) => {
  try {
  
    const invoices = await InvoiceModel.find().populate('booking');
    response.status(200).json(invoices);
  } catch (error) {
    response.status(500).json({ message: "Internal server error", error: error.message });
  }
});



app.get('/invoices/:id', async (request, response) => {
  try {
    const { id } = request.params;
    const invoice = await InvoiceModel.findById(id).populate('booking');
    if (!invoice) return response.status(404).json({ message: "Invoice not found" });
    response.status(200).json(invoice);
  } catch (error) {
    response.status(500).json({ message: "Internal server error", error: error.message });
  }
});



app.put('/invoices/:id', async (request, response) => {
  try {
    const { id } = request.params;
    const {
      booking,
      guest,
      charges,
      subtotal,
      totalAmount,
      discount,
      finalAmount,
      paymentStatus,
      payments,
      invoiceDate,
      issuedBy
    } = request.body;

    await InvoiceModel.updateOne(
      { _id: id },
      {
        $set: {
          booking,
          guest,
          charges,
          subtotal,
          totalAmount,
          discount,
          finalAmount,
          paymentStatus,
          payments,
          invoiceDate,
          issuedBy
        }
      }
    );

    response.status(200).send({ message: "Invoice updated successfully" });
  } catch (error) {
    response.status(500).send({ message: "Internal server error", error: error.message });
  }
});



app.delete('/invoices/:id', async (request, response) => {
  try {
    const { id } = request.params;
    await InvoiceModel.deleteOne({ _id: id });
    response.status(200).send({ message: "Invoice deleted successfully" });
  } catch (error) {
    response.status(500).send({ message: "Internal server error", error: error.message });
  }
});

//Additional Services Cruds

app.post('/additional-services', async (request, response) => {
  try {
    const {
      room,
      guest,
      serviceType,
      description,
      quantity,
      price,
      totalAmount,
      status,
      scheduledTime,
      completedAt,
      assignedTo,
      notes,
      wakeUpTime,
      wakeUpConfirmed,
      pickupLocation,
      destination,
      vehicleType,
    } = request.body;

    await AdditionalServicesModel.insertOne({
      room,
      guest,
      serviceType,
      description,
      quantity,
      price,
      totalAmount,
      status,
      scheduledTime,
      completedAt,
      assignedTo,
      notes,
      wakeUpTime,
      wakeUpConfirmed,
      pickupLocation,
      destination,
      vehicleType,
    });

    response.status(201).send({ message: 'Additional Service created successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.get('/additional-services', async (request, response) => {
  try {
    const services = await AdditionalServicesModel.find();
    response.status(200).send(services);
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.put('/additional-services/:id', async (request, response) => {
  try {
    const { id } = request.params;
    const {
      room,
      guest,
      serviceType,
      description,
      quantity,
      price,
      totalAmount,
      status,
      scheduledTime,
      completedAt,
      assignedTo,
      notes,
      wakeUpTime,
      wakeUpConfirmed,
      pickupLocation,
      destination,
      vehicleType,
    } = request.body;

    await AdditionalServicesModel.updateOne(
      { _id: id },
      {
        $set: {
          room,
          guest,
          serviceType,
          description,
          quantity,
          price,
          totalAmount,
          status,
          scheduledTime,
          completedAt,
          assignedTo,
          notes,
          wakeUpTime,
          wakeUpConfirmed,
          pickupLocation,
          destination,
          vehicleType,
        },
      }
    );

    response.status(200).send({ message: 'Additional Service updated successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});

app.delete('/additional-services/:id', async (request, response) => {
  try {
    const { id } = request.params;
    await AdditionalServicesModel.deleteOne({ _id: id });
    response.status(200).send({ message: 'Additional Service deleted successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});

//Room Cruds


app.post('/rooms',upload.single("image"), async (request, response) => {
  try {
    const { roomNumber, roomType, floor, status, pricing, amenities, bedType, smokingAllowed, view, description, images, notes } = request.body;
    const imagesPath = request.file ? request.file.path : null;

    await RoomModel.insertOne({
      roomImage:imagesPath,
      roomNumber,
      roomType,
      floor,
      status,
      pricing,
      amenities,
      bedType,
      smokingAllowed,
      view,
      description,
      images,
      notes,
    });

    response.status(201).send({ message: 'Room created successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.get('/rooms', async (request, response) => {
  try {
    const rooms = await RoomModel.find();
    response.status(200).json(rooms);
  } catch (error) {
    response.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

// Update Room
app.put('/rooms/:id',upload.single("image"), async (request, response) => {
  try {
    const { id } = request.params;
    const { roomNumber, roomType, floor, status, pricing, amenities, bedType, smokingAllowed, view, description, images, notes } = request.body;
    const imagesPath = request.file ? request.file.path : null;

    await RoomModel.updateOne(
      { _id: id },
      {
        $set: {
          roomImage:imagesPath,
          roomNumber,
          roomType,
          floor,
          status,
          pricing,
          amenities,
          bedType,
          smokingAllowed,
          view,
          description,
          images,
          notes,
        },
      }
    );

    response.status(200).send({ message: 'Room updated successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.delete('/rooms/:id', async (request, response) => {
  try {
    const { id } = request.params;
    await RoomModel.deleteOne({ _id: id });
    response.status(200).send({ message: 'Room deleted successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});

//Housekeeping Cruds



app.post('/housekeeping', async (request, response) => {
  try {
    const { room, assignedTo, taskType, status, scheduledTime, notes, inspectedBy, inspectionStatus, checklist } = request.body;

    await HousekeepingModel.insertOne({
      room,
      assignedTo,
      taskType,
      status,
      scheduledTime,
      notes,
      inspectedBy,
      inspectionStatus,
      checklist,
    });

    response.status(201).send({ message: 'Housekeeping task created successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});

app.get('/housekeeping', async (request, response) => {
  try {
    const tasks = await HousekeepingModel.find();
    response.status(200).json(tasks);
  } catch (error) {
    response.status(500).json({ message: 'Internal server error', error: error.message });
  }
});


app.put('/housekeeping/:id', async (request, response) => {
  try {
    const { id } = request.params;
    const { room, assignedTo, taskType, status, scheduledTime, notes, inspectedBy, inspectionStatus, checklist } = request.body;

    await HousekeepingModel.updateOne(
      { _id: id },
      {
        $set: {
          room,
          assignedTo,
          taskType,
          status,
          scheduledTime,
          notes,
          inspectedBy,
          inspectionStatus,
          checklist,
        },
      }
    );

    response.status(200).send({ message: 'Housekeeping task updated successfully' });
  } catch (error) {
    response.status(500).send({ message: 'Internal server error', error: error.message });
  }
});


app.delete('/housekeeping/:id', async (request, response) => {
  try {
    const { id } = request.params;
    await HousekeepingModel.deleteOne({ _id: id });
    response.status(200).json({ message: 'Housekeeping task deleted successfully' });
  } catch (error) {
    response.status(500).json({ message: 'Internal server error', error: error.message });
  }
});


app.listen(5000, () => {
  console.log("server is running on port 5000");
});
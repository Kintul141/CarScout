const express=require('express');
const app=express();
const cors=require('cors');
const dbConnection=require('./src/utils/dbConnection');
dbConnection.dbConnection();

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));


app.use(express.json());
app.get('/',(req,res)=>{
    res.send('Hello World!');
});

const userRoutes=require('./src/routes/UserRoutes');
app.use('/user',userRoutes);

const carRoutes=require('./src/routes/CarRoutes');
app.use('/car',carRoutes);

const chatRoutes = require('./src/routes/ChatRoutes');
app.use('/chat', chatRoutes);

const paymentRoutes = require('./src/routes/PaymentRoutes');
app.use('/payment', paymentRoutes);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        success: false,
        message: err.message || 'Internal server error'
    });
});


const PORT=3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
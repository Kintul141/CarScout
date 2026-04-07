const crypto = require('crypto');
const Razorpay = require('razorpay');

const createOrder = async (req, res, next) => {
    try {
        const { amount, currency = 'INR', carId } = req.body;
        if (!amount || Number(amount) <= 0) {
            return res.status(400).json({ success: false, message: 'Amount must be greater than zero' });
        }

        const razorpayKey = process.env.RAZORPAY_KEY_ID;
        const razorpaySecret = process.env.RAZORPAY_KEY_SECRET;

        if (!razorpayKey || !razorpaySecret) {
            // Fallback for local development where keys are not configured.
            return res.status(200).json({
                success: true,
                message: 'Razorpay not configured. Returning mock order for local flow.',
                data: {
                    id: `mock_order_${Date.now()}`,
                    amount: Math.round(Number(amount) * 100),
                    currency,
                    receipt: `receipt_${carId || 'car'}_${Date.now()}`,
                    mock: true
                }
            });
        }

        const razorpay = new Razorpay({ key_id: razorpayKey, key_secret: razorpaySecret });
        const order = await razorpay.orders.create({
            amount: Math.round(Number(amount) * 100),
            currency,
            receipt: `receipt_${carId || 'car'}_${Date.now()}`
        });

        return res.status(201).json({ success: true, data: order });
    } catch (error) {
        next(error);
    }
};

const verifyPayment = async (req, res) => {
    const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    } = req.body;

    const razorpaySecret = process.env.RAZORPAY_KEY_SECRET || 'mock_secret';
    const expectedSignature = crypto
        .createHmac('sha256', razorpaySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

    const isValid = expectedSignature === razorpay_signature;

    return res.status(isValid ? 200 : 400).json({
        success: isValid,
        message: isValid ? 'Payment verified' : 'Invalid payment signature'
    });
};

module.exports = {
    createOrder,
    verifyPayment
};

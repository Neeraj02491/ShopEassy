import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import product from "../models/product.js";
import User from "../models/user.js";


 const placeOrder = async (req, res) => {
    try {
        const { userId, address } = req.body;

        // Get Cart
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty " })
        }
        // Prepare Order Items
        const OrderItems = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price,
        }));


        // Calculate Total Amount 
        const totalAmount = OrderItems.reduce((total, item) => total + (item.price * item.quantity), 0);

        // Deduct Stock from products

        for (let item of cart.items) {
            await product.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.quantity } });
        }
        //Create order
        const order = await Order.create({
            userId,
            items: OrderItems,
            address,
            totalAmount,
            paymentMethod: "COD"
        });



        // Clear Cart 
        await Cart.findOneAndUpdate({ userId }, { items: [] });
        res.status(201).json({ Message: "Order placed successfully", orderId: order._id });

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}


// Get all orders of logged-in user
// const getMyOrders = async (req, res) => {
//     try {
//         const orders = await Order.find({
//             userId: req.user._id
//         });

//         res.json(orders);

//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };


const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user._id
        }).populate("items.productId");

        res.json(orders);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




// Get all orders with customer and product details
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate('userId', 'name email')
            .populate('items.productId', 'title image price');

        //res.json(orders);\
        const filteredOrders = orders.filter(order => order.userId);

        res.json(filteredOrders);



    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



export { placeOrder, getOrders, getMyOrders };

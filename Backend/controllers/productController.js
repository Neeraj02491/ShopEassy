import product from "../models/product.js"
import cloudinary from "../config/cloudinary.js";

//create  new product

// export const createProduct = async (req, res) => {
//     try{
//         const products = await product.create(req.body);
//         res.json({
//             message : "Product created successfully",
//             product
//             });

//     }catch (error){
//         res.status(500).json({message : "server error",error});
//     }
// };

export const createProduct = async (req, res) => {
    try {
        let imageUrl = "";

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            imageUrl = result.secure_url;
        }

        const products = await product.create({
            ...req.body,
            imageUrl: imageUrl
        });

        res.json({
            message: "Product created successfully",
            product: products
        });

    } catch (error) {
        console.log("PRODUCT ERROR:", error.message);

        res.status(500).json({
            message: "server error",
            error: error.message
        });
    }
};

// get all products

export const getAllProducts = async (req, res) => {
    try {
        const { search, category } = req.query;
        let filter = {};

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        if (category) {
            filter.category = category;
        }

        const products = await product.find(filter).sort({ createdAt: -1 });

        // console.log("Database:", product.db.name);
        // console.log("Collection:", product.collection.name);

        res.json(products);

    } catch (error) {
        res.status(500).json({ message: "server error", error });
    }
}
// update a product

// export const updateProduct = async (req,res) => {
//     try{
//         const updated = await product.findByIdAndUpdate(
//             req.params.id,
//             req.body,
//             {new : true}
//         );
//         res.json({
//             message : "Product updated successfully",
//             updated
//         });
//     }catch (error){
//         res.status(500).json({message : "server error",error});
//     }
// }

export const updateProduct = async (req, res) => {
    try {
        const updateData = { ...req.body };

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            updateData.imageUrl = result.secure_url;
        }

        const updated = await product.findByIdAndUpdate(
            req.params.id,
            updateData,
         //{ new: true }
         { returnDocument: 'after' }
        );

        res.json({
            message: "Product updated successfully",
            updated
        });
    } catch (error) {
        res.status(500).json({ message: "server error", error });
    }
}


// delete a product

export const deleteProduct = async (req, res) => {
    try {
        await product.findByIdAndDelete(req.params.id);
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "server error", error });
    }


}
import Address from "../models/Address.js";


// save Address 
export const saveAddress = async(req,res) => {
    try{
        const address = await Address.create(req.body);
        res.json({message : "Addess saved successfully", address});

    }catch(error){
        res.status(500).json({message: "Error saving address", error});
    }
}

// Get Address by user Id 

export const getAddresses = async (req,res) =>{
    try{
        const addresses =await Address.find({
            userId : req.params.userId
        });
        res.json(addresses);
    }catch(error){
        res.status(500).json({message : "Error fetching addresses",error})
    }
}

// update Address

export const updateAddress = async (req,res) => {
    try{
        const updateAddress  = await Address.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new : true}
        );
        res.json({
            message : "Address updated successfully",
            updateAddress
        });
    }catch (error){
        res.status(500).json({message : "server error",error});
    }
}

// delete Delete

export const deleteAddress  = async (req,res) => {
    try{
        await Address.findByIdAndDelete(req.params.id);
        res.json({message : "Address deleted successfully"});
    }catch (error){
        res.status(500).json({message : "server error",error});
    }           


}
import Company from "../models/company.js";

export const updateCompany = async (req, res) => {
    try {
        const { companyName, description, website, location, industry, companySize } = req.body

        if (!companyName || !location) {
            return res.status(400).json({
                message: "company name and location are required"
            })
        }

        let company = await Company.findOne({
            user: req.user.id
        })


        if (!company) {
            company = await Company.create({
                user: req.user.id,
                companyName, 
                description, 
                website, 
                location, 
                industry, 
                companySize
            })
        }else{
            company.companyName=companyName
            company.location=location
            company.industry=industry
            company.companySize=companySize

            await company.save()

        }

        res.status(200).json({
            message:"company saved success",company
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"server error"
        })
    }
}

export const getCompanyProfile=async(req,res)=>{
    try {
        const company=await Company.findOne({
            user:req.user.id
        })


        if(!company){
            return res.status(404).json({
                message:"Company not found"
            })
        }


        res.status(200).json({
            message:"Company fetched successfully",
            company
        })


    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message:"server error",
            
        })
    }
}
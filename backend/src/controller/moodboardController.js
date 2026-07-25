import { prisma } from "../config/db.js";

const createMood = async (req,res) => {
    const {imageURL, colorHex} = req.body

    const moodItem = await prisma.mood.create({
        data: {
            userId : req.user.id,
            imageURL : imageURL,
            colorHex : colorHex
        }
    })

    return res.status(201).json({
        status: "success",
        message: "successfully created mood",
        data: moodItem
    })
}

const deleteMood = async (req,res) => {
    const moodItem = await prisma.mood.findUnique({
        where: {id : req.params.id}
    })

    if(!moodItem){
        return res.status(404).json({error: "Mood Not Found"})
    }

    if(moodItem.userId !== req.user.id){
        return res.status(403).json({error: "Cannot Delete This Mood"})
    }

    await prisma.mood.delete({
        where: {id : req.params.id}
    })

    return res.status(200).json({
        status: "success",
        message: "successfully deleted mood",
        
    })
}

const getMoodItems = async (req, res) => {
  try {
    const moods = await prisma.mood.findMany({
      where: {
        userId: req.user.id,
      },
    });

    return res.status(200).json({
      status: "success",
      data: moods,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: error.message,
    });
  }
};


export {createMood, deleteMood, getMoodItems}
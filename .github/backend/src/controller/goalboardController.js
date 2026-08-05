import { prisma } from "../config/db.js";

// Helper to safely parse IDs depending on your Prisma schema (String UUID vs Int)
const parseId = (id) => (isNaN(id) ? id : Number(id));

const createGoal = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        status: "fail",
        error: "Title is required",
      });
    }

    const goal = await prisma.goal.create({
      data: {
        title: title.trim(),
        userId: req.user.id,
      },
    });

    return res.status(201).json({
      status: "success",
      message: "Successfully created goal",
      data: goal,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: error.message,
    });
  }
};

const deleteGoal = async (req, res) => {
  try {
    const goalId = parseId(req.params.id);

    const goalItem = await prisma.goal.findUnique({
      where: { id: goalId },
    });

    if (!goalItem) {
      return res.status(404).json({
        status: "fail",
        error: "Goal Not Found",
      });
    }

    if (goalItem.userId !== req.user.id) {
      return res.status(403).json({
        status: "fail",
        error: "Cannot Delete This Goal",
      });
    }

    await prisma.goal.delete({
      where: { id: goalId },
    });

    return res.status(200).json({
      status: "success",
      message: "Successfully deleted goal",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: error.message,
    });
  }
};

const updateGoalInc = async (req, res) => {
  try {
    const goalId = parseId(req.params.id);

    const goalItem = await prisma.goal.findUnique({
      where: { id: goalId },
    });

    if (!goalItem) {
      return res.status(404).json({
        status: "fail",
        error: "Goal Not Found",
      });
    }

    if (goalItem.userId !== req.user.id) {
      return res.status(403).json({
        status: "fail",
        error: "Cannot Update This Goal",
      });
    }

    const updatedGoal = await prisma.goal.update({
      where: { id: goalId },
      data: {
        progress: Math.min(100, goalItem.progress + 10),
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Successfully incremented goal",
      data: updatedGoal,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: error.message,
    });
  }
};

const updateGoalDec = async (req, res) => {
  try {
    const goalId = parseId(req.params.id);

    const goalItem = await prisma.goal.findUnique({
      where: { id: goalId },
    });

    if (!goalItem) {
      return res.status(404).json({
        status: "fail",
        error: "Goal Not Found",
      });
    }

    if (goalItem.userId !== req.user.id) {
      return res.status(403).json({
        status: "fail",
        error: "Cannot Update This Goal",
      });
    }

    const updatedGoal = await prisma.goal.update({
      where: { id: goalId },
      data: {
        progress: Math.max(0, goalItem.progress - 10),
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Successfully decremented goal",
      data: updatedGoal,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: error.message,
    });
  }
};

const getGoals = async (req, res) => {
  try {
    const goals = await prisma.goal.findMany({
      where: {
        userId: req.user.id,
      },
    });

    return res.status(200).json({
      status: "success",
      data: goals,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: error.message,
    });
  }
};

export {
  createGoal,
  deleteGoal,
  updateGoalDec,
  updateGoalInc,
  getGoals,
};
import {prisma} from "../config/db.js"

const createTask = async (req,res) => {
    const {title, dueDate, subtasks} = req.body

    const parsedDueDate = dueDate
        ? new Date(dueDate)
        : null;

    const task = await prisma.task.create({
        data:{
            userId: req.user.id,
            title: title,
            dueDate: parsedDueDate
        }
    })

    const taskId = task.id

    if(subtasks?.length){
        for (const subtask of subtasks){
            const subtaskItem = await prisma.subtask.create({
                data:{
                    taskId: taskId,
                    title: subtask.title
                }
            })
        }
    }

    const createdTask = await prisma.task.findUnique({
        where: {
            id: task.id,
        },
        include: {
            subtasks: true,
        },
    });
    

    return res.status(201).json({
        status: "success",
        data: createdTask
    });
    
}

const deleteTask = async (req,res) => {
    // console.log(req.params.id)
    const taskItem = await prisma.task.findUnique({
        where : {id: req.params.id}
    })

    if(!taskItem){
        return res.status(404).json({error : "Task not Found"})
    }

    if(taskItem.userId !== req.user.id){
        return res.status(403).json({error: "Not allowed to delete this Task"})
    }

    await prisma.task.delete({
      where: {id : req.params.id}  
    })

    return res.status(200).json({
        status : "success",
        message: "Task deleted successfully"
    })
}

const deleteSubtask = async (req,res) => {
    const subtaskItem = await prisma.subtask.findUnique({
        where : {id : req.params.id}
    })

    if(!subtaskItem){
        return res.status(404).json({error : "Subtask Not Found"})
    }

    await prisma.subtask.delete({
        where: {id : req.params.id}
    })

    return res.status(200).json({
        status : "success",
        message: "Subtask deleted successfully"
    })
}

const getTasks = async (req, res) => {
    try {

        const tasks = await prisma.task.findMany({
            where: {
                userId: req.user.id,
            },
            include: {
                subtasks: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return res.status(200).json({
            status: "success",
            data: tasks,
        });

    } catch (error) {

        return res.status(500).json({
            status: "error",
            error: error.message,
        });

    }
};

const completeSubtask = async (req, res) => {
    try {

        const subtask = await prisma.subtask.findUnique({
            where: {
                id: req.params.id,
            },
            include: {
                task: true,
            },
        });

        if (!subtask) {
            return res.status(404).json({
                error: "Subtask not found",
            });
        }

        if (subtask.task.userId !== req.user.id) {
            return res.status(403).json({
                error: "Not authorized",
            });
        }

        await prisma.subtask.update({
            where: {
                id: req.params.id,
            },
            data: {
                completed: true,
            },
        });

        const subtasks = await prisma.subtask.findMany({
            where: {
                taskId: subtask.taskId,
            },
        });

        const allCompleted = subtasks.every(
            (s) => s.completed
        );

        const updatedTask = await prisma.task.update({
            where: {
                id: subtask.taskId,
            },
            data: {
                completed: allCompleted,
            },
            include: {
                subtasks: true,
            },
        });

        return res.status(200).json({
            status: "success",
            data: updatedTask,
        });

    } catch (error) {

        return res.status(500).json({
            error: error.message,
        });

    }
};

export {createTask, deleteTask, deleteSubtask, getTasks, completeSubtask}
export const quickAdd = (task , date , count , tasks ,subIds) => {
    let taskid = count;
    let taskDate = date;
    let taskObj = {
        id: taskid,
        title: task,
        date: taskDate,
        sub: subIds,
        completed: false
    }
    

    tasks = [...tasks, taskObj];
    return tasks;
}
export const grouping = (tasks) => {
    if(tasks.length === 0) {
        return { overdue: [], today: [], upcoming: [], noDate: [] };
    }
    let currDate = new Date().toLocaleDateString();
    const overdue = tasks.filter((task) => new Date(task.date) < new Date(currDate));
    const today = tasks.filter((task) => new Date(task.date).toLocaleDateString() === new Date(currDate).toLocaleDateString());
    const upcoming = tasks.filter((task) => new Date(task.date) > new Date(currDate));
    const noDate = tasks.filter((task) => !task.date);
    return { overdue, today, upcoming, noDate };
}
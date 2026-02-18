function DynamicDashboard() {

// Greeting:

const userName = "Kimi";

// Conditional Statement:

const isPremiumUser = true;

// Date:

const currentDate = new Date().toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});


// Task List:

const tasks = [
    {taskName: "Learn React", completed: true},
    {taskName: "Build DynamicDashboard", completed: true},
    {taskName: "Push to GitHub", completed: false},

];

// Task Counter:

const completedTasks = tasks.filter(task => task.completed).length;
const incompleteTasks = tasks.length - completedTasks;


    return (
        <main>
            <div>
                {/* Current Date */}
                <p className="date">{currentDate}</p>

                {/* Greeting */}
                <h1>Hello, {userName}!</h1>

                {/* Conditional message */}
                <p>
                    {isPremiumUser 
                    ? "Thank you for being a premium member!" 
                    : "Upgrade to premium to enjoy exclusive features!"}
                </p>
            
                {/* Task list */}
                <ul>
                {tasks.map((task, index) => (
                    <li key = {index}>
                        {task.completed ? "✅" : "❌"} {task.taskName}
                    </li>
                ))}
                </ul>

                <p className="taskCounts">
                {completedTasks} completed • {incompleteTasks} incomplete
                </p>
            </div>
        </main>
        );
    }

export default DynamicDashboard;
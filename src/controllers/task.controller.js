const TaskModel=require("../Model/task.model");
const {success,error}=require("../utils/response");



exports.getTasks=(req,res)=>{


let result=TaskModel.getAll();


// Filtering

if(req.query.status){

result=result.filter(
task=>task.status==req.query.status
);

}


if(req.query.priority){

result=result.filter(
task=>task.priority==req.query.priority
);

}


// Search

if(req.query.search){

result=result.filter(task=>

task.title
.toLowerCase()
.includes(req.query.search.toLowerCase())

);

}


// Sorting

if(req.query.sort){


let key=req.query.sort;


let order=1;


if(key.startsWith("-")){

order=-1;

key=key.substring(1);

}


result.sort((a,b)=>{

return order*
(new Date(a[key])-new Date(b[key]));

});


}



// Pagination

let page=parseInt(req.query.page)||1;

let limit=parseInt(req.query.limit)||5;


let start=(page-1)*limit;


let data=result.slice(
start,
start+limit
);



success(res,
"Tasks fetched successfully",
{

page,
limit,
totalItems:result.length,
data

});


}




exports.getTask=(req,res)=>{


const task=
TaskModel.getById(req.params.id);



if(!task)

return error(
res,
"Task not found",
"Invalid ID"
);



success(
res,
"Task fetched successfully",
task
);



}
exports.createTask = (req, res) => {

    console.log(req.body);

    const task = {
        id: Date.now(),
        ...req.body,
        createdAt: new Date()
    };

    TaskModel.create(task);

    success(res, "Task created", task);
}



// exports.createTask=(req,res)=>{


// const task={

// id:Date.now(),

// ...req.body,

// createdAt:new Date()

// };


// TaskModel.create(task);


// success(
// res,
// "Task created",
// task
// );


// }




exports.updateTask=(req,res)=>{


let task=
TaskModel.update(
req.params.id,
req.body
);


if(!task)

return error(
res,
"Task not found",
"Invalid ID"
);


success(
res,
"Task updated",
task
);


}




exports.deleteTask=(req,res)=>{


let task=
TaskModel.delete(
req.params.id
);


if(!task)

return error(
res,
"Task not found",
"Invalid ID"
);


success(
res,
"Task deleted",
task
);


}
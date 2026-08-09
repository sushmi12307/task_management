const tasks = require("../data/tasks");


class TaskModel{


static getAll(){
    return tasks;
}


static getById(id){

    return tasks.find(
        task=>task.id==id
    );

}


static create(task){

    tasks.push(task);

    return task;

}


static update(id,data){

    const task=this.getById(id);

    if(task){

        Object.assign(task,data);

    }

    return task;

}



static delete(id){

    const index=tasks.findIndex(
        task=>task.id==id
    );


    if(index!=-1){

        return tasks.splice(index,1);

    }

}


}


module.exports=TaskModel;
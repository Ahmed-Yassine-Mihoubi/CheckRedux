import ACTIONTYPES from "./constants"

export function addTask(task){
    return{
        type: ACTIONTYPES.ADD,
        payload: task
    }
}
export function editTask(id, updatedTask){
    return{
        type: ACTIONTYPES.EDIT,
        payload:{
            id,
            updatedTask
        }
    }
}
export function deleteTask(id){
    return{
        type: ACTIONTYPES.DELETE,
        payload: id
    }
}
export function changeStatus(id){
    return{
        type: ACTIONTYPES.CHANGE_STATUS,
        payload: id
    }
}
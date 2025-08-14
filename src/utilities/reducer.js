import ACTIONTYPES from "./constants"

const initState = {
    tasks:  []
}

function reducer(state= initState , action){
    const {tasks} = state
    switch (action.type){
        case ACTIONTYPES.ADD:
            return {
                tasks:  [...tasks, action.payload]
            }
        case ACTIONTYPES.DELETE:
            return {
                tasks: tasks.filter(t => t.id != action.payload)
            }
        case ACTIONTYPES.EDIT:
            return {
                tasks: tasks.map(t => t.id != action.payload.id ? t: {...t, ...action.payload.updatedTask})
            }
        case ACTIONTYPES.CHANGE_STATUS:
            return {
                tasks:  tasks.map(t => t.id != action.payload ? t : {...t, isDone: !t.isDone})
            }
        default:
            //throw new Error('dispatched action is not of a defined type')
            return state
    }
}

export default reducer
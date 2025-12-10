import {nanoid} from 'nanoid'
import {dataList}  from '../data/data.js'


function createToDo(status, mission) {
    const statuses = ["New", "Done", "In action"]
    if (!(statuses.includes(status))) {
        throw new Error(`status can be in ${statuses}`);
    }
    return {
        id: nanoid(),
        createdAt: new Date(),
        status: status,
        mission: mission
    }
}

function updateToDo(id, key, value) {
    if (!(key in dataList[0])){
        throw new Error("key not found");
    }
    let find = dataList.find((obj) => obj.id === id)
    find[key] = value
    dataList.splice(dataList.indexOf(find), 1, find)    
}

function addToDo(ToDoObj) {
    dataList.push(ToDoObj)
}


function deleteToDo(id) {
    for (const mission of dataList) {
        if (id === mission.id) {
            dataList.splice(dataList.indexOf(mission), 1)
            return 
        }
    }
    throw new Error("id not found");
}

function sortedListByStatus() {
    let newList = []
    newList.push(dataList.filter((obj) => obj.status === 'New'))
    newList.push(dataList.filter((obj) => obj.status === 'In action'))
    newList.push(dataList.filter((obj) => obj.status === 'Done'))
    return newList    
}

function sortedListByDate(newToOld = true) {
    if (!(newToOld)) {
        return dataList.sort((obj1, obj2) => obj1.createdAt - obj2.createdAt)
    } else {
        return dataList.reverse(dataList.sort((obj1, obj2) => obj1.createdAt - obj2.createdAt))
    }
}

function searchByName(nameMission) {
    for (const mission of dataList) {
        if (mission.mission === nameMission) {
            console.log(mission);
        }
    }
}



export {createToDo, 
        addToDo,
        updateToDo,
        dataList,
        deleteToDo,
        searchByName,
        sortedListByDate,
        sortedListByStatus
}
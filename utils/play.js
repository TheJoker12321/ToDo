import {createToDo, 
        addToDo,
        dataList,
        deleteToDo,
        searchByName,
        sortedListByDate,
        sortedListByStatus,
        updateToDo} from './funcManage.js'

import readline from 'readline-sync'


function play() {
    let sorted;
    let id;
    let flag = true
    while (flag) {
        console.log(`=======Menu=======
1. Create Task
2. Delete Task
3. Sorted by creation date from newest to oldest
4. Sorted by creation date from oldest to newest
5. Organized by action status ['New', 'In action', 'Done']
6. Search by task name
7. update value by key and id
0. Exit`);
        

        let choose = readline.question("choose 1 option from the menu: ")
        switch (Number(choose)) {
            case 1:
                let statusMission = readline.question("write the status of your mission: ")
                let mission = readline.question("write the name of mission: ")
                let newToDo = createToDo(statusMission, mission)
                addToDo(newToDo)
                break

            case 2:
                id = readline.question("write the id of the ToDo you want remove: ")
                deleteToDo(id)
                break

            case 3:
                sorted = sortedListByDate()
                console.log(sorted);
                break
            
            case 4:
                sorted = sortedListByDate(false)
                console.log(sorted);
                break

            case 5:
                sorted = sortedListByStatus()
                console.log(sorted);
                break
            
            case 6:
                let missionName = readline.question("write the mission name you want to find: ")
                searchByName(missionName)
                break

            case 7:
                id = readline.question("write the id of ToDo you want to change: ")
                let key = readline.question("write the key you want to change: ")
                let value = readline.question("write the value you want to update: ")
                updateToDo(id, key, value)
                break


            case 0:
                flag = false
        }
    }
}

export {dataList, 
        play}
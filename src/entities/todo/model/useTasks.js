import { useCallback, useEffect, useMemo, useRef, useState, useReducer} from "react"
import tasksAPI from "@/shared/api/tasks"

const tasksReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ALL': {
      return Array.isArray(action.tasks) ? action.tasks : state
     }
    case 'ADD': {
      return [...state, action.task]
    }
    case 'TOGGLE_COMPLETE': {
      const {id, isDone} = action

      return state.map((task) =>  {
        return task.id ===  id ? {...task, isDone} : task
      })
    }
    case 'DELATE': {
      return state.filter((task) => task.id !== action.id)
    }
    case 'DELATE_ALL': {
      return []
    }
    default: {
      return state
    }
  }
}

const useTasks = () => {

  const [tasks, dispatch] = useReducer(tasksReducer, [])

 
  const [searchQuery, setSearchQuery] = useState('')
  const [disappearingTaskId, setDisappearingTaskId] = useState(null)
  const [appearingTaskId, setAppearingTaskId] = useState(null)

  const newTaskInputRef = useRef(null)

  const delateAllTasks = useCallback(() => {
    const isConfirmed = confirm('Are you sure you want to delate all')

    if (isConfirmed) {

      tasksAPI.delateAll(tasks)
        .then(() => dispatch({ type: 'DELATE_ALL' }))
    }
  }, [tasks])

  const delateTask = useCallback((taskId) => {
    tasksAPI.delate(taskId)
    .then(() => {
      setDisappearingTaskId(taskId)

      setTimeout(() => {
        dispatch({ type: 'DELATE', id: taskId })
        setDisappearingTaskId
      }, 400)
    })

  }, [])

  const toggleTaskComplete = useCallback((taskId, isDone) => {
    tasksAPI.toggleComplete(taskId, isDone)
      .then(() => {
        dispatch({ type: 'TOGGLE_COMPLETE', id: taskId, isDone})
      })
  }, [])

  const addTask = useCallback((title, callbackAfterAdding) => {
    const newTask = {
      title,
      isDone: false,
    }

    tasksAPI.add(newTask)
    .then((addedTask) => {
      dispatch({ type: 'ADD', task: addedTask })
      callbackAfterAdding()
      setSearchQuery('')
      newTaskInputRef.current.focus()
      setAppearingTaskId(addedTask.id)
      setTimeout(() => {
        setAppearingTaskId(null)
      }, 400)

    })
  }, [])

  useEffect(() => {
    newTaskInputRef.current.focus()

    tasksAPI.getAll().then((serverTasks) => dispatch({ type: 'SET_ALL', tasks: serverTasks}))
  }, [])

  const filteredTasks = useMemo(() => {
    const clearSearchQuery = searchQuery.trim().toLowerCase()
    return clearSearchQuery.length > 0
    ? tasks.filter(({ title }) => title.toLowerCase().includes(clearSearchQuery))
    : null
  }, [searchQuery, tasks])

  return {
    tasks,
    filteredTasks,
    delateTask,
    delateAllTasks,
    toggleTaskComplete,
    searchQuery,
    setSearchQuery,
    newTaskInputRef,
    addTask,
    disappearingTaskId,
    appearingTaskId,
  }
}

export default useTasks
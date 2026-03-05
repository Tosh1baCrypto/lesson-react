import { memo, useContext, useMemo} from 'react'
import { TasksContext } from '@/entities/todo'

const TodoInfo = (props) => {
  const {
    styles
  } = props

  const {
    tasks,
    delateAllTasks,
  } = useContext(TasksContext)


  const total = tasks.length
  const hasTasks = total > 0
  const done = useMemo(() => {
    return tasks.filter(({ isDone }) => isDone).length
  }, [tasks])

  return(
    <div className={styles.info}>
      <div className={styles.totalTasks}>
        Done {done} from {total}
      </div>
      {hasTasks && (
        <button 
          className={styles.delateAllButton}
          type="button"
          onClick={delateAllTasks}
        >
          Delate all
        </button>
      )}
    </div>
  )
}

export default memo(TodoInfo)

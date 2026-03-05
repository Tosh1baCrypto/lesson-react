import { useContext } from "react"
import Field from "@/shared/ui/Field"
import { TasksContext } from "@/entities/todo"

const SearchTaskForm = (props) => {
  const {
    styles
  } = props

  const {
    searchQuery,
    setSearchQuery,
  } = useContext(TasksContext)

  return(
    <form 
      className={styles.form}
      onSubmit={(event) => event.preventDefault()}
    >
      <Field 
        className={styles.field}
        id="search-task"
        label="Search task"
        type="search" 
        value={searchQuery}
        onInput={({target}) => setSearchQuery(target.value)}
      />
    </form>
  )
}

export default SearchTaskForm
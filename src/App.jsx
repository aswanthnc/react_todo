import { Box, Button, TextField } from '@mui/material'
import { useEffect, useState } from 'react'
import TodoBox from './Todobox'



function App() {
	const [count, setCount] = useState(0)
	const [search, setSearch] = useState("")
	const [todos, setTodos] = useState([])
	const [color, setColor] = useState("white")
	const [showPassword, setShowPassword] = useState(false)

	const handleSubmitClick = () => {
		if (search == "") {
			console.log("search empty")
			return;
		}
		setTodos([...todos, search])
		setSearch("")
		console.log("submit clicked")
	}

	const handleInputChange = (event) => {
		setSearch(event.target.value)
	}

	const deleteTodos = (deleteIndex) => {
		const filteredTodos = todos.filter(
			(todo, index) => index !== deleteIndex)
		setTodos(filteredTodos);
	}
	useEffect(() => {
		console.log("todos value changed", todos)
	}, [todos])

	return (
		<>
		<h1 className='list'> to-do list</h1>
			<Box style={{
				backgroundColor: color,
				height: "10vh"
			}} >
				<TextField
					label="todo"
					value={search}
					size="small"
					onChange={handleInputChange} />
				<Button variant="contained"
					onClick={handleSubmitClick}
					disabled={search == ""}
				>add</Button>
			</Box>
			<Box> <hr /></Box>
			<Box>
				
				{
					todos.map((todo, index) => (

						<TodoBox
							key={index}
							todo={todo}
							index={index}
							deleteTodos={deleteTodos}
						/>
					))
				}

			</Box>



		</>
	);
}

export default App

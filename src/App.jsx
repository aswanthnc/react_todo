import {Box,Button,TextField,Typography} from '@mui/material'
import { useEffect, useState } from 'react'
import TodoBox from './Todobox'

function App() {
	const [search, setSearch] = useState("")

	const [todos, setTodos] = useState(() => {

	const savedTodos =
		localStorage.getItem("todos");

	return savedTodos? JSON.parse(savedTodos): [];
});

	const handleSubmitClick = () => {

		if (search == "") {
			return;
		}

		setTodos([
			...todos,
			{
				text: search,
				completed: false
			}
		])

		setSearch("")
	}

	const handleInputChange = (event) => {

		setSearch(event.target.value)
	}

	const deleteTodos = (deleteIndex) => {

		const filteredTodos = todos.filter(
			(todo, index) =>
				index !== deleteIndex
		)

		setTodos(filteredTodos)
	}

	const toggleComplete = (clickedIndex) => {

		const updatedTodos = todos.map(
			(todo, index) => {

				if (index === clickedIndex) {

					return {
						...todo,
						completed: !todo.completed
					}
				}

				return todo
			}
		)

		setTodos(updatedTodos)
	}

	useEffect(() => {

		console.log(todos)

	}, [todos])
	useEffect(() => {

	localStorage.setItem(
		"todos",
		JSON.stringify(todos)
	);

}, [todos]);

	return (

		<Box
			sx={{
				backgroundColor: "#0f172a",

				minHeight: "100vh",

				color: "white",

				display: "flex",

				justifyContent: "center",

				padding: "30px"
			}}
		>

			<Box
				sx={{
					width: "700px",

					marginTop: "30px"
				}}
			>

				<Typography
					variant="h2"

					fontWeight="bold"

					color="white"
				>
					To-do List
				</Typography>

				<Box
					sx={{
						display: "flex",

						gap: "5px",

						marginTop: "20px"
					}}
				>

					<TextField
						fullWidth

						label="todo"

						value={search}

						size="small"

						onChange={handleInputChange}

						sx={{
							backgroundColor: "#1e293b",

							borderRadius: "8px"
						}}
					/>

					<Button
						variant="contained"

						onClick={handleSubmitClick}

						disabled={search == ""}

						sx={{
							borderRadius: "10px"
						}}
					>
						+
					</Button>

				</Box>

				<Box
					sx={{
						marginTop: "20px"
					}}
				>

					{
						todos.map((todo, index) => (

							<TodoBox
								key={index}

								todo={todo}

								index={index}

								deleteTodos={deleteTodos}

								toggleComplete={toggleComplete}
							/>

						))
					}

				</Box>

				<Box
					sx={{
						borderBottom:
							"1px solid #334155",

						marginTop: "30px"
					}}
				/>

				<Box
					sx={{
						display: "flex",

						gap: "15px",

						marginTop: "30px"
					}}
				>

					<Box
						sx={{
							backgroundColor: "#111827",

							padding: "20px",

							borderRadius: "12px",

							flex: 1
						}}
					>

						<Typography color="gray"
			>
							Added
						</Typography>

						<Typography
							variant="h4"

							color="white"
						>
							{todos.length}
						</Typography>

					</Box>

					<Box
						sx={{
							backgroundColor: "#111827",

							padding: "20px",

							borderRadius: "12px",

							flex: 1
						}}
					>

						<Typography color="gray">
							Completed
						</Typography>

						<Typography
							variant="h4"

							color="white"
						>
							{
								todos.filter(
									(todo) =>
										todo.completed
								).length
							}
						</Typography>

					</Box>

				</Box>

			</Box>

		</Box>
	)
}

export default App
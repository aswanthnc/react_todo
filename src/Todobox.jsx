import {Box, Button,Typography} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';

const TodoBox = ({ todo, index, deleteTodos, toggleComplete }) => {
    return (<Box component="section"
        sx={{
            backgroundColor: "#1e293b",

            padding: "5px",

            marginTop: "12px",

            borderRadius: "12px",
            display: "flex",
            justifyContent: "space-between",
             alignItems: "center"
        }}>
        <Typography
            fontSize="18px"
            color="white"
            key={index}
            style={{
                textDecoration: todo.completed ? "line-through" : "none"
            }}
        >

            {todo.text}
        </Typography>
        <Box
	sx={{
		display: "flex",
		gap: "5px"
	}}
>
        <Button variant="text"
            color="success"
            onClick={() =>
                toggleComplete(index)
            }>
            <CheckIcon />
        </Button>
        <Button
            variant="text"

            color="error"


            onClick={() =>
                deleteTodos(index)
            }
        >
            <DeleteIcon />
        </Button>
    </Box>
    </Box>

    )
}
export default TodoBox;
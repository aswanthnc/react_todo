import { Box, Button } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

const TodoBox = ({ todo, index, deleteTodos }) => {
    return ( <Box component="section" sx={{ p: 2 ,m:3 , border: '1px dashed grey' }}>
        <h3 key={index}>
            {todo}
        </h3>
        <Button variant="contained"
            startIcon={<DeleteIcon />} onClick={() =>
                deleteTodos(index)
            }>delete</Button>
    </Box>

    )
}
export default TodoBox;
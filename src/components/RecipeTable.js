import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
} from "@mui/material";

const RecipeTable = ({ recipes, onSelect }) => {
  return (
    <>
      <Typography variant="h6" sx={{ mt: 3 }}>
        Extracted Recipes (Validate Before Processing)
      </Typography>

      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Recipe Name</TableCell>
              <TableCell>Ingredients</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {recipes.map((r, idx) => (
              <TableRow key={idx}>
                <TableCell>{r.recipe_name}</TableCell>
                <TableCell>{r.ingredients.join(", ")}</TableCell>
                <TableCell>
                  <Button variant="outlined" onClick={() => onSelect(idx)}>
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default RecipeTable;

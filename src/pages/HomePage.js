import React, { useState, useRef } from "react";
import {
  Box,
  Button,
  Grid,
  Tabs,
  Tab,
  Typography,
  Paper,
  Backdrop,
  CircularProgress,
} from "@mui/material";

import FileUpload from "../components/FileUpload";
import RecipeTable from "../components/RecipeTable";
import RecipeDetails from "../components/RecipeDetails";
import { parseExcel } from "../utils/excelParser";
import axios from "axios";

const HomePage = () => {
  const [recipes, setRecipes] = useState([]);
  const [processed, setProcessed] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const resultsRef = useRef(null);

  const handleFileUpload = async (file) => {
    setUploadedFile(file);

    try {
      const parsed = await parseExcel(file);
      setRecipes(parsed);
      setProcessed([]);
      setSelectedIndex(0);
    } catch (err) {
      alert(err);
    }
  };

  const processAllergens = async () => {
    if (!uploadedFile) return alert("Please upload a file first.");

    const formData = new FormData();
    formData.append("file", uploadedFile);

    setLoading(true);

    try {
      const res = await axios.post(
        "https://allergen-label-displayer-backend.onrender.com/api/recipes/process",
        formData
      );

      const processedWithIngredients = res.data.recipes.map((r, idx) => ({
        ...r,
        ingredients: recipes[idx]?.ingredients || [],
      }));

      setProcessed(processedWithIngredients);
      setSelectedIndex(0);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } catch (err) {
      console.error(err);
      alert("Backend error while processing allergens");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Backdrop open={loading} sx={{ color: "#fff", zIndex: 2000 }}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <Typography variant="h4" sx={{ mb: 3 }}>
        Allergen Label Displayer
      </Typography>

      <FileUpload onFileSelected={handleFileUpload} />

      {recipes.length > 0 && (
        <>
          <RecipeTable recipes={recipes} onSelect={(i) => setSelectedIndex(i)} />

          <Button
            sx={{ mt: 3 }}
            variant="contained"
            color="primary"
            onClick={processAllergens}
          >
            Process Allergens
          </Button>
        </>
      )}

      {processed.length > 0 && (
        <Grid
          container
          spacing={3}
          sx={{ mt: 4, width: "100%" }}
          ref={resultsRef}
        >
          <Grid item xs={2}>
            <Paper sx={{ height: "100%" }}>
              <Tabs
                orientation="vertical"
                value={selectedIndex}
                onChange={(e, val) => setSelectedIndex(val)}
                sx={{ borderRight: 1, borderColor: "divider" }}
              >
                {processed.map((r, idx) => (
                  <Tab key={idx} label={r.recipe_name} />
                ))}
              </Tabs>
            </Paper>
          </Grid>

          <Grid item xs={10}>
            <RecipeDetails recipe={processed[selectedIndex]} />
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default HomePage;

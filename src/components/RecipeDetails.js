import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Alert,
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";

const RecipeDetails = ({ recipe }) => {
  if (!recipe) return null;

  const {
    recipe_name,
    ingredients_list = [],
    allergens = [],
    flagged_ingredients = {},
    unrecognized_ingredients = [],
    message,
  } = recipe;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
        {recipe_name}
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
        Ingredients
      </Typography>

      <Card variant="outlined" sx={{ mb: 4, borderRadius: 2 }}>
        <CardContent>
          <Stack spacing={1}>
            {ingredients_list.map((ing, idx) => (
              <Box
                key={idx}
                sx={{ display: "flex", alignItems: "center", pl: 1 }}
              >
                <RestaurantMenuIcon
                  fontSize="small"
                  sx={{ color: "#555", mr: 1 }}
                />
                <Typography>{ing}</Typography>
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
        Allergens
      </Typography>

      {allergens.length > 0 ? (
        <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
          {allergens.map((a, i) => (
            <Chip
              key={i}
              label={a}
              icon={<WarningAmberIcon />}
              color="error"
              variant="filled"
              sx={{ fontWeight: 600 }}
            />
          ))}
        </Stack>
      ) : (
        <Typography sx={{ mb: 3 }}>No allergens detected.</Typography>
      )}

      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
        Flagged Ingredients
      </Typography>

      {Object.keys(flagged_ingredients).length > 0 ? (
        <Card variant="outlined" sx={{ mb: 3, borderRadius: 2 }}>
          <CardContent>
            <Stack spacing={2}>
              {Object.entries(flagged_ingredients).map(
                ([ingredient, flags], idx) => (
                  <Box key={idx}>
                    <Typography sx={{ fontWeight: 600, mb: 0.5 }}>
                      {ingredient}
                    </Typography>

                    <Stack direction="row" spacing={1}>
                      {flags.map((flag, id) => (
                        <Chip
                          key={id}
                          label={flag}
                          color="error"
                          size="small"
                        />
                      ))}
                    </Stack>

                    {idx < Object.keys(flagged_ingredients).length - 1 && (
                      <Divider sx={{ mt: 2 }} />
                    )}
                  </Box>
                )
              )}
            </Stack>
          </CardContent>
        </Card>
      ) : (
        <Typography sx={{ mb: 3 }}>No flagged ingredients.</Typography>
      )}

      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
        Unrecognized Ingredients
      </Typography>

      {unrecognized_ingredients.length > 0 ? (
        <Alert severity="warning" sx={{ mb: 3, borderRadius: 2 }}>
          {unrecognized_ingredients.map((u, idx) => (
            <Typography key={idx}>{u}</Typography>
          ))}
        </Alert>
      ) : (
        <Typography sx={{ mb: 3 }}>None</Typography>
      )}

      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
        Warnings
      </Typography>

      <Alert severity="error" sx={{ borderRadius: 2 }}>
        {message}
      </Alert>
    </Box>
  );
};

export default RecipeDetails;

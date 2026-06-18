const express = require("express");
const streamifier = require("streamifier");
const Cocktail = require("../models/Cocktail");
const cloudinary = require("../config/cloudinary");
const protect = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

function parseIngredients(value) {
  if (Array.isArray(value)) {
    return value.map((item) => item.trim()).filter(Boolean);
  }

  return String(value || "")
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function uploadToCloudinary(fileBuffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "cocktail-recipes",
        resource_type: "image"
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
}

async function deleteImage(publicId) {
  if (publicId) {
    await cloudinary.uploader.destroy(publicId);
  }
}

router.use(protect);

router.get("/", async (req, res, next) => {
  try {
    const cocktails = await Cocktail.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json(cocktails);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const cocktail = await Cocktail.findOne({ _id: req.params.id, createdBy: req.user._id });

    if (!cocktail) {
      return res.status(404).json({ message: "Cocktail not found" });
    }

    res.json(cocktail);
  } catch (error) {
    next(error);
  }
});

router.post("/", upload.single("image"), async (req, res, next) => {
  try {
    const payload = {
      name: req.body.name,
      category: req.body.category,
      glass: req.body.glass,
      ingredients: parseIngredients(req.body.ingredients),
      instructions: req.body.instructions,
      createdBy: req.user._id
    };

    if (req.file) {
      const image = await uploadToCloudinary(req.file.buffer);
      payload.imageUrl = image.secure_url;
      payload.imagePublicId = image.public_id;
    }

    const cocktail = await Cocktail.create(payload);
    res.status(201).json(cocktail);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", upload.single("image"), async (req, res, next) => {
  try {
    const cocktail = await Cocktail.findOne({ _id: req.params.id, createdBy: req.user._id });

    if (!cocktail) {
      return res.status(404).json({ message: "Cocktail not found" });
    }

    cocktail.name = req.body.name;
    cocktail.category = req.body.category;
    cocktail.glass = req.body.glass;
    cocktail.ingredients = parseIngredients(req.body.ingredients);
    cocktail.instructions = req.body.instructions;

    if (req.file) {
      await deleteImage(cocktail.imagePublicId);
      const image = await uploadToCloudinary(req.file.buffer);
      cocktail.imageUrl = image.secure_url;
      cocktail.imagePublicId = image.public_id;
    }

    await cocktail.save();
    res.json(cocktail);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const cocktail = await Cocktail.findOne({ _id: req.params.id, createdBy: req.user._id });

    if (!cocktail) {
      return res.status(404).json({ message: "Cocktail not found" });
    }

    await deleteImage(cocktail.imagePublicId);
    await cocktail.deleteOne();
    res.json({ message: "Cocktail deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

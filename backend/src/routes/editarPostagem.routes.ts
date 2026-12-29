import { Router } from "express";
import multer from "multer";
import {verificarAuth} from "../middlewares/auth";
import {editarPostagemController} from "../controller/editarPostagem.controller";

const router = Router();

const tiposPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

const storage = multer.diskStorage({
    
    destination: function (req, file, cb) {
        cb(null, "./uploads");
    },

    filename: function (req, file, cb) {
        const extensao = file.mimetype.split("/")[1];

        cb(null, `${Date.now()}.${extensao}`);
    }
});

const upload = multer({
    storage,

    limits: {
        fileSize: 5 * 1024 * 1024 // Limite de 5 MB
    },

    fileFilter: function (req, file, cb) {

        if (tiposPermitidos.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Apenas imagens JPEG, PNG ou WebP são permitidas."));
        }

    }
});


router.patch("/editarPostagem/:id", verificarAuth, upload.single("imagem") ,editarPostagemController);

export default router;
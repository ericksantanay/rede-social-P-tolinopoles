import { Router } from "express";
import multer from "multer";
import { verificarAuth } from "../middlewares/auth";
import { postagemController } from "../controller/postagem.controller";

const router = Router();

const tiposPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

// Configuração de armazenamento
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, "./uploads");
    },

    filename: function (req, file, cb) {
        const extensao = file.mimetype.split("/")[1];

        cb(null, `${Date.now()}.${extensao}`);
    }

});

// Configuração do Multer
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

// ROTA PRIVADA!
router.post("/postagem",verificarAuth, upload.single("imagem"), postagemController);

export default router;

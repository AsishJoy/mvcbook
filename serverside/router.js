import { Router } from "express";
import * as rh from "./requesthandler.js";
import path from "path";
import upload from "./middleware/multer.js";

const router= Router();

//http//localhost:3000/register  method=POST
router.route("/register").post(upload.single("file"),rh.register);

//http//localhost:3000/display  method=GET
router.route("/display").get(rh.display);

router.route("/delete").delete(rh.deleted);

// router.route("/edit").put(rh.edited)
router.put("/edit/:id", upload.single("img"),rh.edited);


router.route("/image:filename").get((req,res)=>{
    const { filename }= req.params;
    const imagePath = path.resolve(`'my-uploads/'${ filename}`); 
    res.sendFile(imagePath);
})
 


export default router;

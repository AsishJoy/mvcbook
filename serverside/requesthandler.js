import userSchema from "./schema/user.model.js";

export async function register(req, res) {
  try {
    const img = req.file || null;
    const { title, author, price } = req.body;

    await userSchema.create({ title, author, price, img });
    res.redirect("/");
  } catch (error) {
    res.status(500).send(error);
  }
}

export async function display(req, res) {
  try {
    const data = await userSchema.find();
    res.json(data);
  } catch (error) {
    res.status(500).send(error);
  }
}

export async function deleted(req, res) {
  try {
    const { id } = req.body;
    await userSchema.deleteOne({ _id: id });
    res.send("Deleted");
  } catch (error) {
    res.status(500).send(error);
  }
}





export async function edited(req, res) {
  try {
    const { title, author, price } = req.body;
    const { id } = req.params;

    const updateData = { title, author, price };

    // ✅ update image only if new file is uploaded
    if (req.file) {
      updateData.img = req.file;
    }

    await userSchema.updateOne(
      { _id: id },
      { $set: updateData }
    );

    res.send("Updated");
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
}

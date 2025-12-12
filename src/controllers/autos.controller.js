import * as Autos from "../models/autos.model.js";

export const findAll = (req, res) => {
    const data = Autos.findAll();
    res.status(200).json(data);
};

export const findById = (req, res) => {
    const auto = Autos.findById(req.params.id);
    return auto
        ? res.status(200).json(auto)
        : res.status(404).json({ message: "Auto not found" });
};

export const addAuto = (req, res) => {
    // Basic validation
    if (!req.body.make || !req.body.model || !req.body.year) {
        return res.status(400).json({ message: "Make, model, and year are required" });
    }

    const newAuto = Autos.addAuto(req.body);
    res.status(201).json({
        message: "Auto added successfully",
        data: newAuto
    });
};

export const updateAuto = (req, res) => {
    // Now we update directly using the ID from params
    const updatedAuto = Autos.updateAuto(req.params.id, req.body);

    if (!updatedAuto) {
        return res.status(404).json({ message: "Auto not found for update" });
    }

    return res.status(200).json(updatedAuto);
};

export const deleteAuto = (req, res) => {
    // Now we delete directly using the ID from params
    const success = Autos.deleteAuto(req.params.id);

    return success
        ? res.status(200).json({ message: "Auto deleted" })
        : res.status(404).json({ message: "Could not delete auto (not found)" });
};

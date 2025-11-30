const productosService=require('../services/productos.service');
exports.crearProducto=async(req,res)=>{
 const nuevo=await productosService.crear(req.body);
 res.status(201).json(nuevo);
};
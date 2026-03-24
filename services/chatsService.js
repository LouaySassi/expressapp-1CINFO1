const Chat = require('../models/chat');
const Reparations = require('../models/reparations');
var socketIo = require('socket.io')
 
 
function socketIO(server) {
    const io = socketIo(server);
     io.on("connection",async (socket)=>{
        console.log("user connected with socket id"+socket.id); 
        io.emit("msg","msg from serveur")
        const chats = await Chat.find();
        io.emit("msg", JSON.stringify(chats))
        socket.on("sendMsg",async (data)=>{
            console.log(data)
            io.emit("msg", data)
            const newChat={
                content: data,
                status: "sent",
                cdate: new Date()
            }
            const chatDB = await new Chat(newChat).save();
            console.log(chatDB)
        })

        socket.on("reparer", async (id) => {
            console.log("reparer:", id);
            try {
                const reparation = await Reparations.findByIdAndUpdate(id.trim(), { statut: "terminé" }, { new: true });
                if (reparation) {
                    io.emit("msg2", "Réparé: " + JSON.stringify(reparation));
                } else {
                    socket.emit("msg2", "Aucune réparation trouvée avec id: " + id);
                }
            } catch (err) {
                socket.emit("msg2", "Erreur: " + err.message);
            }
        });

        socket.on("affRepar", async (id) => {
            console.log("affRepar:", id);
            try {
                const reparation = await Reparations.findById(id.trim());
                if (reparation) {
                    socket.emit("msg2", "Réparation: " + JSON.stringify(reparation));
                } else {
                    socket.emit("msg2", "Aucune réparation trouvée avec id: " + id);
                }
            } catch (err) {
                socket.emit("msg2", "Erreur: " + err.message);
            }
        });
    })
 return io;
}

const findAll = async(req, res) => {
    const chats = await Chat.find();
    res.json(chats);
}

async function findById(req, res) {
    const chat = await Chat.findById(req.params.id);
    res.json(chat);
}

async function add(req, res) {
    let newChat = req.body;
    newChat.cdate = new Date();
    newChat.status = "seen";
    //chatDB
    console.log(newChat);
    const chatDB = await new Chat(newChat).save();
    res.json(chatDB);
}

const update = async (req, res) => {
    const chat = await Chat.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(chat);
}

async function deleteById(req, res) {
    const chat = await Chat.findByIdAndDelete(req.params.id);
    res.json(chat);
}

module.exports = {
    socketIO,
    findAll,
    findById,
    add,
    update,
    deleteById
};
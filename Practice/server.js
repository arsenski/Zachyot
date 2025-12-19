const express = require('express');  
const User = require('./models/user'); 
const PORT = 3000;
const app = express();
app.use(express.json()); 

//формы нету, но представим что есть

app.post('/register', async (req, res) => {
    try {
        const existingUser = await User.findOne({ 
            where: { id: req.body.id }
        });
        if (existingUser) {
            return res.status(409).json({ error: 'Пользователь существует' });
        }

        const user = await User.create(req.body);
        res.status(201).json(user);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/users/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        
        const user = await User.findOne({ where: { id: userId } });
        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }
        
        await User.destroy({ where: { id: userId } });
        
        res.json({ message: 'Пользователь удален', id: userId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }S
});

app.get('/users', async (req, res) => {
    try {
        const allUsers = await User.findAll();
        res.json(allUsers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => console.log('Сервер запущен'));
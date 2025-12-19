const { DataTypes, sequelize} = require('sequelize');


const sequelize = new Sequelize('zachyot', 'postgres', '1234321', {
  host: 'localhost', 
  dialect: 'postgres',
  port: 5432,
});

const user = sequelize.define('user', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        validate: {
            len: [3, 50]
        }
    },
    email: {
        type: DataTypes.STRING,
        validate: {
            isEmail: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }
});
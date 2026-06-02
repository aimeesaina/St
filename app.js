const express=require('express');
const bcrypt=require('bcrypt');
const port=5000;
const mysql=require('mysql2');
const cors=require('cors');
const app=express();
const jwt=require('jsonwebtoken');
app.use(cors());
app.use(express.json());
const con= mysql.createPool({
    host: '127.0.0.1',
    user: "root",
    password: "",
    database: 'Rugom_Grobal_Technologies_Ltd',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

con.query('SELECT 1', (err) => {
    if (err) {
        console.error('database pool error', err);
    } else {
        console.log('database pool connected');
    }
});

    app.post('/login', (req, res) => {
const { username, password } = req.body;
    const sql = "SELECT * FROM user WHERE username=?";
    con.query(sql, [username], async (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({message:'Database error', success: false});
        }
        if (result.length === 0) {
            return res.status(400).json({message:'User not found', success: false});
        }
        const user = result[0];
        try {
            const match = await bcrypt.compare(password, user.password);
            console.log(`Login attempt: ${username}, providedPass: ${password}, storedHash: ${user.password.substring(0,20)}..., match: ${match}`);
            if (match) {
                return res.json({message:'Login successful', success: true, user: {id: user.id, username: user.username}});
            } else {
                return res.status(400).json({message:'Wrong password', success: false});
            }
        } catch (bcryptErr) {
            console.error('bcrypt error:', bcryptErr);
            return res.status(500).json({message:'Authentication error', success: false});
        }
    });

});



app.post('/create-account',(req,res)=>{
  const{username,password}=req.body;
con.query('select*from user where username=?',[username],(err,result)=>{
if(!username || !password){
    res.json('username and password are required');
}
else if(err){
    console.error('query error',err);;
}
else if(result.length>0){
    res.json(`${username} already exists`);
}
else{
    const{username,password}=req.body;
    const sql=` insert into user(username,password) values(?,?)`
    bcrypt.hash(password,10,(err,hash)=>{
        if(err){
            console.error(err);
 }
else{
 con.query(sql,[username,hash],(err,result)=>{
 if(err){
 console.error(err);
 }
    else{
     res.json({message:"account created successfully"})
        }
    })
     }
 })
        }
    })
})

app.get('/users',(req,res)=>{
    con.query("select*from user",(err,result)=>{
if(err){
    console.error('query error',err);
}
else{
    res.json(result);
}
    })
})
app.post('/login',(req,res)=>{
    const{username,password}=req.body;
    const sql='select*from user where username=?'
    con.query(sql,[username],(err,result)=>{
        if(err){
            res.json('query error',err);
        }
        else if(result.length===0){
         res.json('user not found');
        }
        const user=result[0]
        if(result.length>0){
            bcrypt.compare(password,user.password,(err,isMatch)=>{
                if(err){
                    console.error(err);

                }
                 else if(isMatch){
                    req.session.user=user.username
            res.json({message:`user logged in`,user:req.session.user})
                }
                else{
                    res.json('invalid password')
                }

            })
           
        }
    })
})
 
    app.delete('/users/:id',(req,res)=>{
     const id=req.params.id;
    db.query('select * from user where id=?',[id],(err,result)=>{
     if(err){
    console.error('query error',err);
     return res.status(500).json({message:'Database error'});
            }
    if(result.length===0){
    return res.status(404).json({message:'user not found'});
            }
     db.query('delete from user where id=?',[id],(err,result)=>{
     if(err){
    console.error('delete error',err);
     return res.status(500).json({message:'Delete failed'});
    }
    res.json({message:'user deleted'});
    })
        })
    })
//insert customer
app.post('/customer',(req,res)=>{
const {fname,lname,telephone}=req.body;
if(!fname || !lname|| !telephone){
return res.status(400).json({message:'Missing required customer fields'});
        }
con.query( 'INSERT INTO customer(fname,lname,telephone) VALUES(?,?,?)',[fname,lname,telephone],(err,result)=>{
     if(err){
     console.error('customer insert error',err);
     return res.status(500).json({message:'Insert failed'});
     }
     return res.json({message:'customer inserted'});
    }
    );
    })
//insert competitor
app.post('/competitor',(req,res)=>{
const {name,location}=req.body;
if(!name || !location){
return res.status(400).json({message:'Missing required competitor fields'});
        }
con.query( 'INSERT INTO competitor(name,location) VALUES(?,?)',[name,location],(err,result)=>{
     if(err){
     console.error('competitor insert error',err);
     return res.status(500).json({message:'Insert failed'});
     }
     return res.json({message:'competitor inserted'});
    }
    );
    })
//get customers
app.get('/customers',(req,res)=>{
    con.query('select*from customer',(err,result)=>{

        if(err){
            console.error('query error',err)
        }
        else if(result.length===0){
            res.json('customer not found')
        }

        else{
            res.json(result)
        }
    });
})
    //get competitors
app.get('/competitors',(req,res)=>{
    con.query('select*from competitor',(err,result)=>{

        if(err){
            console.error('query error',err)
        }
        else if(result.length===0){
            res.json('competitor not found')
        }

        else{
            res.json(result)
        }
    })
})
//delete customer
app.delete('/customer/:id',(req,res)=>{
    const id=req.params.id;
    con.query('select*from customer where id=?',[id],(err,result)=>{
    if(err){
        console.error(err)
    }
    else if(result.length===0){
        res.json ({message:'customer not found'})
    }
    else{
        con.query('delete from customer where id=?',[id],(err,result)=>{
            res.json('customer deleted')
        })
    }
    })
})
//delete competitor
app.delete('/competitor/:id',(req,res)=>{
    const id=req.params.id;
    con.query('select*from competitor where id=?',[id],(err,result)=>{
    if(err){
        console.error(err)
    }
    else if(result.length===0){
        res.json ({message:'competitor not found'})
    }
    else{
        con.query('delete from competitor where id=?',[id],(err,result)=>{
            res.json('competitor deleted')
        })
    }
    })
})
//update customer
app.put('/customer/:id',(req,res)=>{
    const id=req.params.id
    con.query('select *from customer where id=?',[id],(err,result)=>{
        if(err){
            console.log('query error',err)
        }
        else if(result.length===0){
            res.json('customer not found')
        }
        else{
            const{fname,lname,telephone}=req.body;
            con.query('update customer set fname=?,lname=?,telephone=? where id=?',[fname,lname,telephone,id],(err,result)=>{
             if(err){
                console.error('query error',err)
             }
             else{
                res.json('customer updated')
             }
            })
        } 
    })
})
//update competitor
app.put('/competitor/:id',(req,res)=>{
    const id=req.params.id
    con.query('select *from competitor where id=?',[id],(err,result)=>{
        if(err){
            console.log('query error',err)
        }
        else if(result.length===0){
            res.json('competitor not found')
        }
        else{
            const{name,location}=req.body;
            con.query('update competitor set name=?,location=? where id=?',[name,location,id],(err,result)=>{
             if(err){
                console.error('query error',err)
             }
             else{
                res.json('competitor updated')
             }
            })
        } 
    })
})
app.get('/customer/:id',(req,res)=>{
    const id=req.params.id;
    con.query('select *from customer where id=?',[id],(err,result)=>{
        if(err){
            console.error('query error',err)
        }
        else if(result.length===0){
            res.status(404).json('not found');
        }
        else{
            res.json(result)
        }
    })
})
//get competitor by id
app.get('/competitor/:id',(req,res)=>{
    const id=req.params.id;
    con.query('select *from competitor where id=?',[id],(err,result)=>{
        if(err){
            console.error('query error',err)
        }
        else if(result.length===0){
            res.status(404).json('not found');
        }
        else{
            res.json(result)
        }
    })
})

app.get('/dashboard',(req,res)=>{
 res.json('welcome to dashboard');
})
app.post("/logout", (req, res) => {
    res.json({ message: "Logout Successful" });
});
app.get("/reportcust", (req, res) => {
  const sql = `SELECT *FROM customer RIGHT JOIN competitor ON customer.id = competitor.cust_id`;
  con.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});
app.get("/reportcomp", (req, res) => {
const sql = ` SELECT *FROM competitorLEFT JOIN customerON competitor.cust_id = customer.id `;
  con.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});
app.listen(port,()=>{
console.log(`server running on port ${port}`);
})

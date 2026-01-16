
const books=require('../models/bookmodel')
const stripe = require('stripe')(process.env.paymentKey);


exports.addBook=async(req,res)=>{
    console.log("Inside add book");
    console.log(req.body);
    //Object destructuring
    const{title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category}= req.body
    //image file to filename
    console.log(req.files); //image file [{...},{...},{...}]
    const uploadedImages = []
    req.files.map(item => uploadedImages.push(item.filename))
    console.log(uploadedImages); // {img1,img2,img3}
    // get user mail from jwt verification
    const userMail = req.payload
    console.log(userMail);

    // check if book already exists
    try{
        const existingBook = await books.findOne({title,userMail})
        if(existingBook){
            res.status(402).json("Book already exists...")
        }
        // if not exists, add new book and save
        else{
            const newBook = await books({
                title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category,uploadedImages,userMail
            })
            await newBook.save()
            res.status(200).json("Book added successfully...")
        }
    }catch(err){
        res.status(500).json("Err"+err)
    }

    // res.send("request recieved...")
}

exports.getBooks = async(req,res)=>{
    console.log(req.query);
    console.log(req.query.search);
    searchKey = req.query.search
   
    try{
        const query = {
            title:{
                $regex:searchKey,
                $options:'i'
            }
        }
        const allBooks = await books.find(query)
        res.status(200).json(allBooks)
    }catch(err){
        res.status(500).json("err"+err)
    }
}

exports.getHomeBooks = async(req,res)=>{
    try{
        const allBooks = await books.find().sort({_id:-1}).limit(4)
        res.status(200).json(allBooks)
    }catch(err){
        res.status(500).json("err"+err)
    }
}

exports.viewBook = async (req, res) => {

    console.log(req.params);


    try {
        const { id } = req.params
        console.log(id);

        const viewexistBook = await books.findOne({ _id: id })
        if (viewexistBook) {
            res.status(200).json(viewexistBook)
        }
        else {
            res.status(404).json("Book Not Found")
        }

    } catch (error) {
        res.status(500).json(error)

    }
    res.send('req received')

}

exports.buyBook = async (req, res) => {
    console.log("inside payment");
    const { bookDetails } = req.body
    email = req.payload.userMail
    try {
        const existingBook = await books.findByIdAndUpdate(bookDetails._id, {
            title: bookDetails.title,
            author: bookDetails.author,
            noofpages: bookDetails.noofpages,
            imageUrl: bookDetails.imageUrl,
            price: bookDetails.price,
            dprice: bookDetails.dprice,
            abstract: bookDetails.abstract,
            publisher: bookDetails.publisher,
            language: bookDetails.language,
            isbn: bookDetails.isbn,
            category: bookDetails.category,
            UploadedImages: bookDetails.UploadedImages,
            status: "sold",
            userMail: bookDetails.userMail,
            brought: email
        }, { new: true })
        const line_items = [
            {
                price_data: {
                    currency: "usd",
                    product_data: {
                        name: bookDetails.title,
                        description: `${bookDetails.author} | ${bookDetails.publisher}`,
                        images: [bookDetails.imageUrl],
                        metadata: {
                            title: bookDetails.title,
                            author: bookDetails.author,
                            noofpages: bookDetails.noofpages,
                            imageUrl: bookDetails.imageUrl,
                            price: bookDetails.price,
                            dprice: bookDetails.dprice,
                            abstract: bookDetails.abstract,
                            publisher: bookDetails.publisher,
                            language: bookDetails.language,
                            isbn: bookDetails.isbn,
                            category: bookDetails.category,
                            UploadedImages: bookDetails.UploadedImages,
                            status: "sold",
                            userMail: bookDetails.userMail,
                            brought: email,
                        },
                    },
                    unit_amount: Math.round(Number(bookDetails.dprice) * 100),
                },
                quantity: 1,
            },
        ];
        const session = await stripe.checkout.sessions.create({
            payment_method_types:['card'],
            success_url: 'http://localhost:5173/payment-success',
            cancel_url: 'http://localhost:5173/payment-error',
            line_items,
            mode: 'payment',
        });

        res.status(200).json({message:"success",session,sessionID:session.id})

    } catch (err) {
        res.status(500).json("payment err" + err)
    }

}
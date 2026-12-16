

const createUser=(id,name ,email)=>{
  return {
    id,name,email
  };
};
const validation =(name,email)=>{
  if(!name|| !email){
    return {
      valid:false,
      message:"Name and Email are Required"
    };
  }
  if(!email.includes("@")){
    return {
      valid:false,
      message:"Invalid email Address"
    };
  }
  return {
    valid:true
  }
};
module.exports={ createUser,validation}
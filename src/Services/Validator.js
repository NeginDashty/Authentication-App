

export const validateRegister=({firstName, lastName, email, password, profileFile, idFile, videoFile})=>{
    const errors={};
    if(!firstName.trim()) errors.firstName='Please enter the first name!';
    if(!lastName.trim()) errors.lastName='please enter the last name!';
    if (!/\S+@\S+\.\S+/.test(email)) errors.email = 'Please enter a valid email!';
    if (password.length < 6) errors.password = 'Password must be at least 6 characters';

    const validateFile=(file,maxSize,name)=>{
        //checking file size - file.size=byte *1024*1024

        if(file && file.size> maxSize *1024*1024){
            errors[name]=`${name} must be smaller than${maxSize} MB`;
        }
    };
    validateFile(profileFile,2,'profileFile');
    validateFile(idFile,5,'idFile');
    validateFile(videoFile,20,'videoFile');


    return errors;
    
}
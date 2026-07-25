export function buildSandpackFiles(generatedFiles){

    const files = {};

    generatedFiles.forEach(file=>{

        files[`/${file.path}`]={
            code:file.code
        };

    });

    return files;

}
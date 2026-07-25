export function buildFileTree(files) {
    const tree = {};

    files.forEach((file) => {
        const parts = file.path.split("/");

        let current = tree;

        parts.forEach((part, index) => {

            const isFile = index === parts.length - 1;

            if (isFile) {
                current[part] = file;
            } else {
                if (!current[part]) {
                    current[part] = {};
                }

                current = current[part];
            }
        });
    });

    return tree;
}
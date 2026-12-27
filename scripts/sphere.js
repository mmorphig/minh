function createSphere(size, thickness, char = "H", filling = null) {
    if (size < 1) {
        throw new Error("Size must be positive.");
    }
    if (thickness <= 0) {
        throw new Error("Thickness must be positive.");
    }

    const center = (size - 1) / 2;
    const radius = center + 0.5;
    const innerRadius = Math.max(0, radius - thickness);
    const sphere = [];

    for (let z = 0; z < size; z++) {
        const layer = [];
        for (let y = 0; y < size; y++) {
            const row = [];
            for (let x = 0; x < size; x++) {
                const distance =
                    (x - center) ** 2 +
                    (y - center) ** 2 +
                    (z - center) ** 2;

                const outer = distance <= radius ** 2;
                const inner = distance < innerRadius ** 2;

                row.push(outer && !inner);
            }
            layer.push(row);
        }
        sphere.push(layer);
    }

    const result = [];

    for (let z = 0; z < size; z++) {
        const layer = [];
        for (let y = 0; y < size; y++) {
            let line = "";
            for (let x = 0; x < size; x++) {
                if (
                    z === size - 1 &&
                    x === Math.floor(size / 2) &&
                    y === Math.floor(size / 2)
                ) {
                    line += "#";
                    continue;
                }
                if (!sphere[z][y][x]) {
                    line += " ";
                    continue;
                }

                let value = char;

                if (filling !== null) {
                    let touchingSpace = false;

                    for (let dz = -1; dz <= 1; dz++) {
                        for (let dy = -1; dy <= 1; dy++) {
                            for (let dx = -1; dx <= 1; dx++) {
                                if (dx === 0 && dy === 0 && dz === 0) {
                                    continue;
                                }

                                const nx = x + dx;
                                const ny = y + dy;
                                const nz = z + dz;

                                if (
                                    nx < 0 || nx >= size ||
                                    ny < 0 || ny >= size ||
                                    nz < 0 || nz >= size ||
                                    !sphere[nz][ny][nx]
                                ) {
                                    touchingSpace = true;
                                    break;
                                }
                            }
                            if (touchingSpace) break;
                        }
                        if (touchingSpace) break;
                    }
                    if (!touchingSpace) {
                        value = filling;
                    }
                }
                line += value;
            }
            layer.push(line);
        }
        result.push(layer);
    }
    return result;
}

console.log(JSON.stringify(createSphere(65, 1, "H"), null, null));
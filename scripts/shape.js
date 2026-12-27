function createShape(sizeX, sizeY, sizeZ) {
  if (sizeX < 1 || sizeY < 1 || sizeZ < 1) {
    throw new Error("Shape dimensions must be positive.");
  }

  const shapes = [];

  const builder = {
    addSphere(size, thickness, char = "H", filling = null) {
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

      shapes.push({
        sizeX: size,
        sizeY: size,
        sizeZ: size,
        data: sphere,
        char,
        filling
      });

      return builder;
    },

    addDonut(
      width,
      height,
      thickness,
      char = "H",
      filling = null,
      empty = " ",
      x_offset = 0,
      y_offset = 0,
      z_offset = 0,
      rotationX = 0,
      rotationY = 0,
      rotationZ = 0
    ) {
      if (width < 1 || height < 1) {
        throw new Error("Width and height must be positive.");
      }

      if (thickness <= 0) {
        throw new Error("Thickness must be positive.");
      }

      for (const rotation of [rotationX, rotationY, rotationZ]) {
        if (![0, 90, 180, 270].includes(rotation)) {
          throw new Error("Rotations must be 0, 90, 180, or 270 degrees.");
        }
      }

      const rx = width / 2;
      const ry = height / 2;

      const innerRx = Math.max(0, rx - thickness);
      const innerRy = Math.max(0, ry - thickness);

      const cx = (width - 1) / 2;
      const cy = (height - 1) / 2;

      const donut = [];

      for (let y = 0; y < height; y++) {
        const row = [];

        for (let x = 0; x < width; x++) {
          const dx = rx ? (x - cx) / rx : 0;
          const dy = ry ? (y - cy) / ry : 0;

          const outer = dx * dx + dy * dy <= 1;

          let inner = false;

          if (innerRx > 0 && innerRy > 0) {
            const idx = (x - cx) / innerRx;
            const idy = (y - cy) / innerRy;

            inner = idx * idx + idy * idy < 1;
          }

          row.push(outer && !inner);
        }

        donut.push(row);
      }

      const data = [];

      for (let y = 0; y < height; y++) {
        const row = [];

        for (let x = 0; x < width; x++) {
          if (!donut[y][x]) {
            row.push(empty);
            continue;
          }

          let value = char;

          if (filling !== null) {
            let touchingSpace = false;

            for (let dy = -1; dy <= 1 && !touchingSpace; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;

                const nx = x + dx;
                const ny = y + dy;

                if (
                  nx < 0 || nx >= width ||
                  ny < 0 || ny >= height ||
                  !donut[ny][nx]
                ) {
                  touchingSpace = true;
                  break;
                }
              }
            }

            if (!touchingSpace) {
              value = filling;
            }
          }

          row.push(value);
        }

        data.push(row);
      }

      let rotated = [data];
      let dimensions = [width, height, 1];

      for (let i = 0; i < rotationX / 90; i++) {
        const [w, h, d] = dimensions;
        const next = Array.from({
            length: w
          }, () =>
          Array.from({
            length: d
          }, () => Array(h))
        );

        for (let z = 0; z < d; z++) {
          for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
              next[h - 1 - y][z][x] = rotated[z][y][x];
            }
          }
        }

        rotated = next;
        dimensions = [w, d, h];
      }

      for (let i = 0; i < rotationY / 90; i++) {
        const [w, h, d] = dimensions;
        const next = Array.from({
            length: h
          }, () =>
          Array.from({
            length: d
          }, () => Array(w))
        );

        for (let z = 0; z < d; z++) {
          for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
              next[x][y][d - 1 - z] = rotated[z][y][x];
            }
          }
        }

        rotated = next;
        dimensions = [d, h, w];
      }

      for (let i = 0; i < rotationZ / 90; i++) {
        const [w, h, d] = dimensions;
        const next = Array.from({
            length: d
          }, () =>
          Array.from({
            length: w
          }, () => Array(h))
        );

        for (let z = 0; z < d; z++) {
          for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
              next[z][x][h - 1 - y] = rotated[z][y][x];
            }
          }
        }

        rotated = next;
        dimensions = [h, w, d];
      }

      shapes.push({
        sizeX: dimensions[0],
        sizeY: dimensions[1],
        sizeZ: dimensions[2],
        data: rotated.map(layer =>
          layer.map(row => row.map(value => value !== empty))
        ),
        characters: rotated,
        x_offset,
        y_offset,
        z_offset
      });

      return builder;
    },

    build() {
      const result = Array.from({
          length: sizeZ
        },
        () => Array.from({
            length: sizeY
          },
          () => Array(sizeX).fill(" ")
        )
      );

      for (const shape of shapes) {
        const offsetX = Math.floor((sizeX - shape.sizeX) / 2) + (shape.x_offset || 0);
        const offsetY = Math.floor((sizeY - shape.sizeY) / 2) + (shape.y_offset || 0);
        const offsetZ = Math.floor((sizeZ - shape.sizeZ) / 2) + (shape.z_offset || 0);

        for (let z = 0; z < shape.sizeZ; z++) {
          for (let y = 0; y < shape.sizeY; y++) {
            for (let x = 0; x < shape.sizeX; x++) {
              if (!shape.data[z][y][x]) continue;

              let value;

              if (shape.characters) {
                value = shape.characters[z][y][x];
              } else {
                value = shape.char;

                if (shape.filling !== null) {
                  let touchingSpace = false;

                  for (let dz = -1; dz <= 1 && !touchingSpace; dz++) {
                    for (let dy = -1; dy <= 1 && !touchingSpace; dy++) {
                      for (let dx = -1; dx <= 1; dx++) {
                        if (dx === 0 && dy === 0 && dz === 0) continue;

                        const nx = x + dx;
                        const ny = y + dy;
                        const nz = z + dz;

                        if (
                          nx < 0 || nx >= shape.sizeX ||
                          ny < 0 || ny >= shape.sizeY ||
                          nz < 0 || nz >= shape.sizeZ ||
                          !shape.data[nz][ny][nx]
                        ) {
                          touchingSpace = true;
                          break;
                        }
                      }
                    }
                  }

                  if (!touchingSpace) {
                    value = shape.filling;
                  }
                }
              }

              const targetX = x + offsetX;
              const targetY = y + offsetY;
              const targetZ = z + offsetZ;

              if (
                targetX >= 0 && targetX < sizeX &&
                targetY >= 0 && targetY < sizeY &&
                targetZ >= 0 && targetZ < sizeZ
              ) {
                result[targetZ][targetY][targetX] = value;
              }
            }
          }
        }
      }

      result[sizeZ - 1][Math.floor(sizeY / 2)][Math.floor(sizeX / 2)] = "#";

      return result.map(layer =>
        layer.map(row => row.join(""))
      );
    }
  };

  return builder;
}

const shape = createShape(65, 65, 65)
  .addSphere(17, 1, "C")
  .addDonut(45, 45, 4, "C")
  .addDonut(43, 43, 2, "C", null, " ", 0, 0, 1)
  .addDonut(43, 43, 2, "C", null, " ", 0, 0, -1)
  .addDonut(65, 65, 4, "H", null, " ", 0, 0, 0, 90)
  .addDonut(63, 63, 2, "H", null, " ", 0, 1, 0, 90)
  .addDonut(63, 63, 2, "H", null, " ", 0, -1, 0, 90)
  .build();

console.log(JSON.stringify(shape, null, null))

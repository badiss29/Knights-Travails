function knightMoves(start, end) {
  const moves = [
    [2, 1], [1, 2], [-1, 2], [-2, 1],
    [-2, -1], [-1, -2], [1, -2], [2, -1],
  ];

  function isValid(x, y) {
    return x >= 0 && x < 8 && y >= 0 && y < 8;
  }

  let queue = [start];
  let visited = new Set([start.toString()]);
  let cameFrom = {};
  cameFrom[start.toString()] = null;

  while (queue.length > 0) {
    let [x, y] = queue.shift();

    if (x === end[0] && y === end[1]) {

      let path = [];
      let cur = end.toString();
      while (cur !== null) {
        let [cx, cy] = cur.split(",").map(Number);
        path.push([cx, cy]);
        cur = cameFrom[cur];
      }
      path.reverse();
      console.log(
        `You made it in ${path.length - 1} moves! Here's your path:`
      );
      console.log(path);
      return path;
    }

    for (let [dx, dy] of moves) {
      let nx = x + dx, ny = y + dy;
      if (isValid(nx, ny) && !visited.has([nx, ny].toString())) {
        queue.push([nx, ny]);
        visited.add([nx, ny].toString());
        cameFrom[[nx, ny].toString()] = [x, y].toString();
      }
    }
  }
}

knightMoves([0,0],[3,3]);
knightMoves([3,3],[0,0]);
knightMoves([0,0],[7,7]);
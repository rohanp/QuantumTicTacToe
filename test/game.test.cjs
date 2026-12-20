const {test}=require('node:test');
const assert=require('node:assert/strict');
const Game=require('../src/Game');

function play(game, actions){
  for(const action of actions){
    if(typeof action==='number') game.handleSquareClick(action-1);
    else{
      const [square, mark]=action;
      assert.ok(game.state.cycleSquares.includes(square-1));
      assert.ok(game.state.qSquares[square-1].includes(mark));
      assert.ok(game.state.cycleMarks.includes(mark));
      game.handleSquareClick(square-1);
      game.handleCollapse(mark);
    }
  }
}
const finalSquare=[2,7,1,9,5,2,1,5,3,7,8,9,4,2,3,5,[3,'Y4']];
test('a legal last-square position allows a classical move and a win',()=>{
  const game=new Game({timed:false});
  play(game,finalSquare);
  assert.equal(game.remainingSquares(),1);
  const status=game.handleSquareClick(5);
  assert.equal(game.state.cSquares[5],'X5');
  assert.equal(game.state.gameOver,true);
  assert.equal(game.state.xScore,1);
  assert.match(status.X,/X wins/);
});
test('a full board without a line is a draw',()=>{
  const game=new Game({timed:false});
  game.state.cSquares=['X1','Y1','X2','X3','Y2','Y3','Y4','X4',null];
  game.state.turnNum=5;
  assert.match(game.handleSquareClick(8).X,/Draw/);
  assert.equal(game.state.gameOver,true);
  assert.deepEqual([game.state.xScore,game.state.yScore],[0,0]);
});
test('same-device mode never schedules a clock',t=>{
  const scheduled=t.mock.method(globalThis,'setInterval',()=>{throw Error('Unexpected clock')});
  const game=new Game({timed:false});
  play(game,[1,2,3,4]);
  assert.equal(scheduled.mock.callCount(),0);
  assert.equal(game.state.gameOver,false);
});
test('timed mode still ends and cleans up at zero',t=>{
  let tick;
  t.mock.method(globalThis,'setInterval',fn=>{tick=fn;return 123;});
  const clear=t.mock.method(globalThis,'clearInterval',()=>{});
  const game=new Game();
  game.handleSquareClick(0);
  game.state.xTimeLeft=1;
  tick();
  assert.equal(game.state.xTimeLeft,0);
  assert.equal(game.state.gameOver,true);
  assert.deepEqual(clear.mock.calls[0].arguments,[123]);
});
test('simultaneous lines for both players score 1 and 0.5',()=>{
  const game=new Game({timed:false});
  play(game,[4,2,5,4,1,7,7,9,7,2,1,5,[4,'Y1'],3,8,8,6,6,8,[8,'X5']]);
  assert.deepEqual([game.state.xScore,game.state.yScore],[1,0.5]);
});
test('two lines for one player score 1.5',()=>{
  const game=new Game({timed:false});
  play(game,[3,9,4,2,3,5,8,6,3,9,[9,'X3'],7,1,7,8,4,1,4,8,[7,'X4']]);
  assert.deepEqual([game.state.xScore,game.state.yScore],[1.5,0]);
});

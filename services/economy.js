function spinResult(bet){
  const r = Math.random()

  if(r < 0.45) return 0
  if(r < 0.8) return bet * 2
  return bet * 5
}

function xpGain(user, win){
  user.xp += win ? 20 : 5

  if(user.xp >= user.level * 150){
    user.level++
    user.xp = 0
  }
}

module.exports = { spinResult, xpGain }
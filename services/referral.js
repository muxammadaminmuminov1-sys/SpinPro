async function referralReward(user, refUser){
  if(!refUser) return

  refUser.balance += 100
  refUser.refCount += 1

  user.referredBy = refUser.userId

  await refUser.save()
}
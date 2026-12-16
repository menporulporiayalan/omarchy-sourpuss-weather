const assert = require('node:assert/strict')
const lines = require('./i18n/en.json')
const {daylight,mood,phase,remark} = require('node:vm').runInNewContext(
  require('node:fs').readFileSync(__dirname+'/Mood.js','utf8')+'\n;({daylight,mood,phase,remark})')
const report={utc_offset_seconds:19800,daily:{time:['2026-12-16'],
  sunrise:['2026-12-16T06:30'],sunset:['2026-12-16T17:58']}}
for(const [time,expected] of [['06:29',false],['06:30',true],['17:57',true],['17:58',false],['23:45',false]])
  assert.equal(daylight(report,Date.parse('2026-12-16T'+time+'+05:30')),expected)
for(const [code,temp,wind,key] of [[0,21,0,'clear'],[3,21,0,'cloud'],[0,33,0,'hot'],[0,4,0,'cold'],
  [95,20,0,'storm'],[61,20,0,'rain'],[45,20,0,'fog'],[71,0,0,'snow'],[0,21,40,'wind']]){
  const c={openMeteoWeatherCode:code,temp_C:temp,windspeedKmph:wind}
  assert.equal(mood(c,true),key)
  const night=mood(c,false)
  assert.equal(night,key==='clear'?'night':key+'Night')
  for(let i=0;i<8;i++){
    assert.ok(lines[key+i])
    assert.ok(lines[night+i])
    assert.doesNotMatch(lines[night+i],/sun|blue sky|daylight/i)
  }
}
assert.equal(mood({weatherCode:'119',temp_C:'21'},false),'cloudNight')
// US Naval Observatory, December 2026, UTC
for(const [date,index] of [['09T00:52',0],['12T12:00',1],['17T05:42',2],['21T00:00',3],
  ['24T01:28',4],['27T12:00',5],['30T18:59',6],['04T12:00',7]])
  assert.equal(phase(Date.parse('2026-12-'+date+'Z')),index)
const reachable = new Set()
const loading = {}
for(let i=0;i<2;i++) reachable.add(remark(loading,"waiting",0))
for(const key of ['clear','storm','cloud','wind','rain','snow','fog','hot','cold']){
  for(const day of [true,false]){
    const pool=day?key:key==='clear'?'night':key+'Night'
    for(let i=0;i<8;i++){
      const decks={}
      let previous
      for(let j=0;j<24;j++){
        const id=remark(decks,pool,i)
        reachable.add(id)
        assert.ok(lines[id],id)
        assert.notEqual(id,previous)
        if(j%(day?6:4)===0) assert.equal(id,'moon.'+key+'.'+i)
        if(!day) assert.doesNotMatch(lines[id],/sun|blue sky|daylight/i)
        previous=id
      }
    }
  }
}
assert.deepEqual(reachable,new Set(Object.keys(lines)))
assert.equal(new Set([...reachable].map(id=>lines[id])).size,250)

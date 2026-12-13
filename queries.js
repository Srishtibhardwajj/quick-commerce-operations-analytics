const d=db.getSiblingDB('quick_commerce_assignment');
d.orders.deleteMany({});d.orders.insertMany(JSON.parse(require('fs').readFileSync('orders.json','utf8')));
function report(field,filter,event){printjson(d.orders.aggregate([{$match:filter},{$group:{_id:'$'+field,total:{$sum:1},events:{$sum:{$cond:[event,1,0]}}}},{$match:{total:{$gte:20}}},{$project:{total:1,events:1,rate:{$round:[{$multiply:[100,{$divide:['$events','$total']}]},2]}}},{$sort:{rate:-1,_id:1}}]).toArray());}
report('area',{status:'Delivered'},{$gt:['$minutes',30]});
report('category',{},{$eq:['$status','Cancelled']});
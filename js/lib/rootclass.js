(function($) {
	/**
	 * @module Core
	 * @class RootClass 
	 */
	var ObjectCreate = (Object.create)?
			function(w){return Object.create(w);} :
			(function(){function w(){}return function(x){w.prototype=x;return new w();};}());
	RootClass ={
			New: function(extend){
				var newobj = ObjectCreate(this);
				newobj.parent = this;
				
				if(extend)
					$.extend(newobj,extend);
				
				return newobj;
			},
			/**
			 * use: this.__super('funcname',arguments);
			 */
			__super: function(name,arg){
				var parent = this.parent;
				while(parent[name] == this[name]){
					parent = parent.parent;
				}
				return parent[name].apply(this,arg);
			},
			init: function(){
				return this;
			},
			/**
			 * Attach event hadler function for one or more events
			 * @method on
			 * @param {string} event
			 * @param {function} fn Callback
			 * @return undefined
			 */
			on: function(event,fn){
				$(this).on(event,fn);
			},
			/**
			 * Detach event hadler function for one or more events
			 * @method off
			 * @param {string} event
			 * @param {function} fn Callback
			 * @return undefined
			 */
			off: function(event,fn){
				$(this).off(event,fn);
			},
			/**
			 * Trigger events attached for event
			 * @method trigger
			 * @param {string} event Event name
			 * @param {any} [...args] event arguments
			 * @return jQuery
			 */
			trigger: function(event){
				var args = Array.prototype.slice.call(arguments);
				args.shift();
				return $(this).trigger(event, args);
			},
			triggerHandler: function(event){
				var args = Array.prototype.slice.call(arguments);
				args.shift();
				return $(this).triggerHandler(event, args);
			},
			/**
			 * static. dummy for interface functions
			 */
			__abstract: function(){
				console.log('Dummy. Should be overriden','error');
			}
	};
})($);

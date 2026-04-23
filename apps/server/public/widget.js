"use strict";var Chattr=(()=>{var Qe=Object.defineProperty;var zt=(s,e,t)=>e in s?Qe(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var At=(s,e)=>{for(var t in e)Qe(s,t,{get:e[t],enumerable:!0})};var b=(s,e,t)=>zt(s,typeof e!="symbol"?e+"":e,t);var u={};At(u,{BRAND:()=>ts,DIRTY:()=>V,EMPTY_PATH:()=>Ot,INVALID:()=>g,NEVER:()=>Ws,OK:()=>S,ParseStatus:()=>C,Schema:()=>x,ZodAny:()=>U,ZodArray:()=>W,ZodBigInt:()=>q,ZodBoolean:()=>Q,ZodBranded:()=>ye,ZodCatch:()=>ae,ZodDate:()=>J,ZodDefault:()=>re,ZodDiscriminatedUnion:()=>_e,ZodEffects:()=>M,ZodEnum:()=>se,ZodError:()=>T,ZodFirstPartyTypeKind:()=>y,ZodFunction:()=>we,ZodIntersection:()=>X,ZodIssueCode:()=>d,ZodLazy:()=>ee,ZodLiteral:()=>te,ZodMap:()=>pe,ZodNaN:()=>me,ZodNativeEnum:()=>ne,ZodNever:()=>L,ZodNull:()=>Y,ZodNullable:()=>R,ZodNumber:()=>F,ZodObject:()=>E,ZodOptional:()=>z,ZodParsedType:()=>f,ZodPipeline:()=>be,ZodPromise:()=>B,ZodReadonly:()=>ie,ZodRecord:()=>ke,ZodSchema:()=>x,ZodSet:()=>fe,ZodString:()=>Z,ZodSymbol:()=>ue,ZodTransformer:()=>M,ZodTuple:()=>O,ZodType:()=>x,ZodUndefined:()=>G,ZodUnion:()=>K,ZodUnknown:()=>P,ZodVoid:()=>he,addIssueToContext:()=>p,any:()=>ls,array:()=>fs,bigint:()=>as,boolean:()=>at,coerce:()=>Ps,custom:()=>st,date:()=>is,datetimeRegex:()=>et,defaultErrorMap:()=>I,discriminatedUnion:()=>bs,effect:()=>Ms,enum:()=>Es,function:()=>Cs,getErrorMap:()=>ce,getParsedType:()=>N,instanceof:()=>ns,intersection:()=>vs,isAborted:()=>ve,isAsync:()=>de,isDirty:()=>xe,isValid:()=>D,late:()=>ss,lazy:()=>Ss,literal:()=>Ts,makeIssue:()=>ge,map:()=>ks,nan:()=>rs,nativeEnum:()=>zs,never:()=>hs,null:()=>ds,nullable:()=>Ns,number:()=>rt,object:()=>ms,objectUtil:()=>He,oboolean:()=>$s,onumber:()=>Is,optional:()=>Ls,ostring:()=>js,pipeline:()=>Rs,preprocess:()=>Os,promise:()=>As,quotelessJson:()=>Mt,record:()=>_s,set:()=>ws,setErrorMap:()=>Nt,strictObject:()=>gs,string:()=>nt,symbol:()=>os,transformer:()=>Ms,tuple:()=>xs,undefined:()=>cs,union:()=>ys,unknown:()=>us,util:()=>_,void:()=>ps});var _;(function(s){s.assertEqual=r=>{};function e(r){}s.assertIs=e;function t(r){throw new Error}s.assertNever=t,s.arrayToEnum=r=>{let a={};for(let i of r)a[i]=i;return a},s.getValidEnumValues=r=>{let a=s.objectKeys(r).filter(o=>typeof r[r[o]]!="number"),i={};for(let o of a)i[o]=r[o];return s.objectValues(i)},s.objectValues=r=>s.objectKeys(r).map(function(a){return r[a]}),s.objectKeys=typeof Object.keys=="function"?r=>Object.keys(r):r=>{let a=[];for(let i in r)Object.prototype.hasOwnProperty.call(r,i)&&a.push(i);return a},s.find=(r,a)=>{for(let i of r)if(a(i))return i},s.isInteger=typeof Number.isInteger=="function"?r=>Number.isInteger(r):r=>typeof r=="number"&&Number.isFinite(r)&&Math.floor(r)===r;function n(r,a=" | "){return r.map(i=>typeof i=="string"?`'${i}'`:i).join(a)}s.joinValues=n,s.jsonStringifyReplacer=(r,a)=>typeof a=="bigint"?a.toString():a})(_||(_={}));var He;(function(s){s.mergeShapes=(e,t)=>({...e,...t})})(He||(He={}));var f=_.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),N=s=>{switch(typeof s){case"undefined":return f.undefined;case"string":return f.string;case"number":return Number.isNaN(s)?f.nan:f.number;case"boolean":return f.boolean;case"function":return f.function;case"bigint":return f.bigint;case"symbol":return f.symbol;case"object":return Array.isArray(s)?f.array:s===null?f.null:s.then&&typeof s.then=="function"&&s.catch&&typeof s.catch=="function"?f.promise:typeof Map<"u"&&s instanceof Map?f.map:typeof Set<"u"&&s instanceof Set?f.set:typeof Date<"u"&&s instanceof Date?f.date:f.object;default:return f.unknown}};var d=_.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]),Mt=s=>JSON.stringify(s,null,2).replace(/"([^"]+)":/g,"$1:"),T=class s extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};let t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){let t=e||function(a){return a.message},n={_errors:[]},r=a=>{for(let i of a.issues)if(i.code==="invalid_union")i.unionErrors.map(r);else if(i.code==="invalid_return_type")r(i.returnTypeError);else if(i.code==="invalid_arguments")r(i.argumentsError);else if(i.path.length===0)n._errors.push(t(i));else{let o=n,c=0;for(;c<i.path.length;){let l=i.path[c];c===i.path.length-1?(o[l]=o[l]||{_errors:[]},o[l]._errors.push(t(i))):o[l]=o[l]||{_errors:[]},o=o[l],c++}}};return r(this),n}static assert(e){if(!(e instanceof s))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,_.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){let t={},n=[];for(let r of this.issues)if(r.path.length>0){let a=r.path[0];t[a]=t[a]||[],t[a].push(e(r))}else n.push(e(r));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}};T.create=s=>new T(s);var Lt=(s,e)=>{let t;switch(s.code){case d.invalid_type:s.received===f.undefined?t="Required":t=`Expected ${s.expected}, received ${s.received}`;break;case d.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(s.expected,_.jsonStringifyReplacer)}`;break;case d.unrecognized_keys:t=`Unrecognized key(s) in object: ${_.joinValues(s.keys,", ")}`;break;case d.invalid_union:t="Invalid input";break;case d.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${_.joinValues(s.options)}`;break;case d.invalid_enum_value:t=`Invalid enum value. Expected ${_.joinValues(s.options)}, received '${s.received}'`;break;case d.invalid_arguments:t="Invalid function arguments";break;case d.invalid_return_type:t="Invalid function return type";break;case d.invalid_date:t="Invalid date";break;case d.invalid_string:typeof s.validation=="object"?"includes"in s.validation?(t=`Invalid input: must include "${s.validation.includes}"`,typeof s.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${s.validation.position}`)):"startsWith"in s.validation?t=`Invalid input: must start with "${s.validation.startsWith}"`:"endsWith"in s.validation?t=`Invalid input: must end with "${s.validation.endsWith}"`:_.assertNever(s.validation):s.validation!=="regex"?t=`Invalid ${s.validation}`:t="Invalid";break;case d.too_small:s.type==="array"?t=`Array must contain ${s.exact?"exactly":s.inclusive?"at least":"more than"} ${s.minimum} element(s)`:s.type==="string"?t=`String must contain ${s.exact?"exactly":s.inclusive?"at least":"over"} ${s.minimum} character(s)`:s.type==="number"?t=`Number must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${s.minimum}`:s.type==="bigint"?t=`Number must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${s.minimum}`:s.type==="date"?t=`Date must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(s.minimum))}`:t="Invalid input";break;case d.too_big:s.type==="array"?t=`Array must contain ${s.exact?"exactly":s.inclusive?"at most":"less than"} ${s.maximum} element(s)`:s.type==="string"?t=`String must contain ${s.exact?"exactly":s.inclusive?"at most":"under"} ${s.maximum} character(s)`:s.type==="number"?t=`Number must be ${s.exact?"exactly":s.inclusive?"less than or equal to":"less than"} ${s.maximum}`:s.type==="bigint"?t=`BigInt must be ${s.exact?"exactly":s.inclusive?"less than or equal to":"less than"} ${s.maximum}`:s.type==="date"?t=`Date must be ${s.exact?"exactly":s.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(s.maximum))}`:t="Invalid input";break;case d.custom:t="Invalid input";break;case d.invalid_intersection_types:t="Intersection results could not be merged";break;case d.not_multiple_of:t=`Number must be a multiple of ${s.multipleOf}`;break;case d.not_finite:t="Number must be finite";break;default:t=e.defaultError,_.assertNever(s)}return{message:t}},I=Lt;var Je=I;function Nt(s){Je=s}function ce(){return Je}var ge=s=>{let{data:e,path:t,errorMaps:n,issueData:r}=s,a=[...t,...r.path||[]],i={...r,path:a};if(r.message!==void 0)return{...r,path:a,message:r.message};let o="",c=n.filter(l=>!!l).slice().reverse();for(let l of c)o=l(i,{data:e,defaultError:o}).message;return{...r,path:a,message:o}},Ot=[];function p(s,e){let t=ce(),n=ge({issueData:e,data:s.data,path:s.path,errorMaps:[s.common.contextualErrorMap,s.schemaErrorMap,t,t===I?void 0:I].filter(r=>!!r)});s.common.issues.push(n)}var C=class s{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){let n=[];for(let r of t){if(r.status==="aborted")return g;r.status==="dirty"&&e.dirty(),n.push(r.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){let n=[];for(let r of t){let a=await r.key,i=await r.value;n.push({key:a,value:i})}return s.mergeObjectSync(e,n)}static mergeObjectSync(e,t){let n={};for(let r of t){let{key:a,value:i}=r;if(a.status==="aborted"||i.status==="aborted")return g;a.status==="dirty"&&e.dirty(),i.status==="dirty"&&e.dirty(),a.value!=="__proto__"&&(typeof i.value<"u"||r.alwaysSet)&&(n[a.value]=i.value)}return{status:e.value,value:n}}},g=Object.freeze({status:"aborted"}),V=s=>({status:"dirty",value:s}),S=s=>({status:"valid",value:s}),ve=s=>s.status==="aborted",xe=s=>s.status==="dirty",D=s=>s.status==="valid",de=s=>typeof Promise<"u"&&s instanceof Promise;var m;(function(s){s.errToObj=e=>typeof e=="string"?{message:e}:e||{},s.toString=e=>typeof e=="string"?e:e?.message})(m||(m={}));var A=class{constructor(e,t,n,r){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=r}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},Ge=(s,e)=>{if(D(e))return{success:!0,data:e.value};if(!s.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;let t=new T(s.common.issues);return this._error=t,this._error}}};function v(s){if(!s)return{};let{errorMap:e,invalid_type_error:t,required_error:n,description:r}=s;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:r}:{errorMap:(i,o)=>{let{message:c}=s;return i.code==="invalid_enum_value"?{message:c??o.defaultError}:typeof o.data>"u"?{message:c??n??o.defaultError}:i.code!=="invalid_type"?{message:o.defaultError}:{message:c??t??o.defaultError}},description:r}}var x=class{get description(){return this._def.description}_getType(e){return N(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:N(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new C,ctx:{common:e.parent.common,data:e.data,parsedType:N(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let t=this._parse(e);if(de(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){let t=this._parse(e);return Promise.resolve(t)}parse(e,t){let n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){let n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:N(e)},r=this._parseSync({data:e,path:n.path,parent:n});return Ge(n,r)}"~validate"(e){let t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:N(e)};if(!this["~standard"].async)try{let n=this._parseSync({data:e,path:[],parent:t});return D(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>D(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){let n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){let n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:N(e)},r=this._parse({data:e,path:n.path,parent:n}),a=await(de(r)?r:Promise.resolve(r));return Ge(n,a)}refine(e,t){let n=r=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(r):t;return this._refinement((r,a)=>{let i=e(r),o=()=>a.addIssue({code:d.custom,...n(r)});return typeof Promise<"u"&&i instanceof Promise?i.then(c=>c?!0:(o(),!1)):i?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,r)=>e(n)?!0:(r.addIssue(typeof t=="function"?t(n,r):t),!1))}_refinement(e){return new M({schema:this,typeName:y.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return z.create(this,this._def)}nullable(){return R.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return W.create(this)}promise(){return B.create(this,this._def)}or(e){return K.create([this,e],this._def)}and(e){return X.create(this,e,this._def)}transform(e){return new M({...v(this._def),schema:this,typeName:y.ZodEffects,effect:{type:"transform",transform:e}})}default(e){let t=typeof e=="function"?e:()=>e;return new re({...v(this._def),innerType:this,defaultValue:t,typeName:y.ZodDefault})}brand(){return new ye({typeName:y.ZodBranded,type:this,...v(this._def)})}catch(e){let t=typeof e=="function"?e:()=>e;return new ae({...v(this._def),innerType:this,catchValue:t,typeName:y.ZodCatch})}describe(e){let t=this.constructor;return new t({...this._def,description:e})}pipe(e){return be.create(this,e)}readonly(){return ie.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},Rt=/^c[^\s-]{8,}$/i,jt=/^[0-9a-z]+$/,It=/^[0-9A-HJKMNP-TV-Z]{26}$/i,$t=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,Pt=/^[a-z0-9_-]{21}$/i,Wt=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,Ht=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,Dt=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,Zt="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$",De,Ut=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Bt=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Vt=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Ft=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,qt=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Qt=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Ke="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Jt=new RegExp(`^${Ke}$`);function Xe(s){let e="[0-5]\\d";s.precision?e=`${e}\\.\\d{${s.precision}}`:s.precision==null&&(e=`${e}(\\.\\d+)?`);let t=s.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function Gt(s){return new RegExp(`^${Xe(s)}$`)}function et(s){let e=`${Ke}T${Xe(s)}`,t=[];return t.push(s.local?"Z?":"Z"),s.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function Yt(s,e){return!!((e==="v4"||!e)&&Ut.test(s)||(e==="v6"||!e)&&Vt.test(s))}function Kt(s,e){if(!Wt.test(s))return!1;try{let[t]=s.split(".");if(!t)return!1;let n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),r=JSON.parse(atob(n));return!(typeof r!="object"||r===null||"typ"in r&&r?.typ!=="JWT"||!r.alg||e&&r.alg!==e)}catch{return!1}}function Xt(s,e){return!!((e==="v4"||!e)&&Bt.test(s)||(e==="v6"||!e)&&Ft.test(s))}var Z=class s extends x{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==f.string){let a=this._getOrReturnCtx(e);return p(a,{code:d.invalid_type,expected:f.string,received:a.parsedType}),g}let n=new C,r;for(let a of this._def.checks)if(a.kind==="min")e.data.length<a.value&&(r=this._getOrReturnCtx(e,r),p(r,{code:d.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),n.dirty());else if(a.kind==="max")e.data.length>a.value&&(r=this._getOrReturnCtx(e,r),p(r,{code:d.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),n.dirty());else if(a.kind==="length"){let i=e.data.length>a.value,o=e.data.length<a.value;(i||o)&&(r=this._getOrReturnCtx(e,r),i?p(r,{code:d.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}):o&&p(r,{code:d.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}),n.dirty())}else if(a.kind==="email")Dt.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"email",code:d.invalid_string,message:a.message}),n.dirty());else if(a.kind==="emoji")De||(De=new RegExp(Zt,"u")),De.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"emoji",code:d.invalid_string,message:a.message}),n.dirty());else if(a.kind==="uuid")$t.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"uuid",code:d.invalid_string,message:a.message}),n.dirty());else if(a.kind==="nanoid")Pt.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"nanoid",code:d.invalid_string,message:a.message}),n.dirty());else if(a.kind==="cuid")Rt.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"cuid",code:d.invalid_string,message:a.message}),n.dirty());else if(a.kind==="cuid2")jt.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"cuid2",code:d.invalid_string,message:a.message}),n.dirty());else if(a.kind==="ulid")It.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"ulid",code:d.invalid_string,message:a.message}),n.dirty());else if(a.kind==="url")try{new URL(e.data)}catch{r=this._getOrReturnCtx(e,r),p(r,{validation:"url",code:d.invalid_string,message:a.message}),n.dirty()}else a.kind==="regex"?(a.regex.lastIndex=0,a.regex.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"regex",code:d.invalid_string,message:a.message}),n.dirty())):a.kind==="trim"?e.data=e.data.trim():a.kind==="includes"?e.data.includes(a.value,a.position)||(r=this._getOrReturnCtx(e,r),p(r,{code:d.invalid_string,validation:{includes:a.value,position:a.position},message:a.message}),n.dirty()):a.kind==="toLowerCase"?e.data=e.data.toLowerCase():a.kind==="toUpperCase"?e.data=e.data.toUpperCase():a.kind==="startsWith"?e.data.startsWith(a.value)||(r=this._getOrReturnCtx(e,r),p(r,{code:d.invalid_string,validation:{startsWith:a.value},message:a.message}),n.dirty()):a.kind==="endsWith"?e.data.endsWith(a.value)||(r=this._getOrReturnCtx(e,r),p(r,{code:d.invalid_string,validation:{endsWith:a.value},message:a.message}),n.dirty()):a.kind==="datetime"?et(a).test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{code:d.invalid_string,validation:"datetime",message:a.message}),n.dirty()):a.kind==="date"?Jt.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{code:d.invalid_string,validation:"date",message:a.message}),n.dirty()):a.kind==="time"?Gt(a).test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{code:d.invalid_string,validation:"time",message:a.message}),n.dirty()):a.kind==="duration"?Ht.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"duration",code:d.invalid_string,message:a.message}),n.dirty()):a.kind==="ip"?Yt(e.data,a.version)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"ip",code:d.invalid_string,message:a.message}),n.dirty()):a.kind==="jwt"?Kt(e.data,a.alg)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"jwt",code:d.invalid_string,message:a.message}),n.dirty()):a.kind==="cidr"?Xt(e.data,a.version)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"cidr",code:d.invalid_string,message:a.message}),n.dirty()):a.kind==="base64"?qt.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"base64",code:d.invalid_string,message:a.message}),n.dirty()):a.kind==="base64url"?Qt.test(e.data)||(r=this._getOrReturnCtx(e,r),p(r,{validation:"base64url",code:d.invalid_string,message:a.message}),n.dirty()):_.assertNever(a);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(r=>e.test(r),{validation:t,code:d.invalid_string,...m.errToObj(n)})}_addCheck(e){return new s({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...m.errToObj(e)})}url(e){return this._addCheck({kind:"url",...m.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...m.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...m.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...m.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...m.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...m.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...m.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...m.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...m.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...m.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...m.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...m.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...m.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...m.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...m.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...m.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...m.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...m.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...m.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...m.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...m.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...m.errToObj(t)})}nonempty(e){return this.min(1,m.errToObj(e))}trim(){return new s({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new s({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new s({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(let t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(let t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}};Z.create=s=>new Z({checks:[],typeName:y.ZodString,coerce:s?.coerce??!1,...v(s)});function es(s,e){let t=(s.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,r=t>n?t:n,a=Number.parseInt(s.toFixed(r).replace(".","")),i=Number.parseInt(e.toFixed(r).replace(".",""));return a%i/10**r}var F=class s extends x{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==f.number){let a=this._getOrReturnCtx(e);return p(a,{code:d.invalid_type,expected:f.number,received:a.parsedType}),g}let n,r=new C;for(let a of this._def.checks)a.kind==="int"?_.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),p(n,{code:d.invalid_type,expected:"integer",received:"float",message:a.message}),r.dirty()):a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(n=this._getOrReturnCtx(e,n),p(n,{code:d.too_small,minimum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),r.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(n=this._getOrReturnCtx(e,n),p(n,{code:d.too_big,maximum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),r.dirty()):a.kind==="multipleOf"?es(e.data,a.value)!==0&&(n=this._getOrReturnCtx(e,n),p(n,{code:d.not_multiple_of,multipleOf:a.value,message:a.message}),r.dirty()):a.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),p(n,{code:d.not_finite,message:a.message}),r.dirty()):_.assertNever(a);return{status:r.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,m.toString(t))}gt(e,t){return this.setLimit("min",e,!1,m.toString(t))}lte(e,t){return this.setLimit("max",e,!0,m.toString(t))}lt(e,t){return this.setLimit("max",e,!1,m.toString(t))}setLimit(e,t,n,r){return new s({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:m.toString(r)}]})}_addCheck(e){return new s({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:m.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:m.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:m.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:m.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:m.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:m.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:m.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:m.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:m.toString(e)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&_.isInteger(e.value))}get isFinite(){let e=null,t=null;for(let n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}};F.create=s=>new F({checks:[],typeName:y.ZodNumber,coerce:s?.coerce||!1,...v(s)});var q=class s extends x{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==f.bigint)return this._getInvalidInput(e);let n,r=new C;for(let a of this._def.checks)a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(n=this._getOrReturnCtx(e,n),p(n,{code:d.too_small,type:"bigint",minimum:a.value,inclusive:a.inclusive,message:a.message}),r.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(n=this._getOrReturnCtx(e,n),p(n,{code:d.too_big,type:"bigint",maximum:a.value,inclusive:a.inclusive,message:a.message}),r.dirty()):a.kind==="multipleOf"?e.data%a.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),p(n,{code:d.not_multiple_of,multipleOf:a.value,message:a.message}),r.dirty()):_.assertNever(a);return{status:r.value,value:e.data}}_getInvalidInput(e){let t=this._getOrReturnCtx(e);return p(t,{code:d.invalid_type,expected:f.bigint,received:t.parsedType}),g}gte(e,t){return this.setLimit("min",e,!0,m.toString(t))}gt(e,t){return this.setLimit("min",e,!1,m.toString(t))}lte(e,t){return this.setLimit("max",e,!0,m.toString(t))}lt(e,t){return this.setLimit("max",e,!1,m.toString(t))}setLimit(e,t,n,r){return new s({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:m.toString(r)}]})}_addCheck(e){return new s({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:m.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:m.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:m.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:m.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:m.toString(t)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}};q.create=s=>new q({checks:[],typeName:y.ZodBigInt,coerce:s?.coerce??!1,...v(s)});var Q=class extends x{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==f.boolean){let n=this._getOrReturnCtx(e);return p(n,{code:d.invalid_type,expected:f.boolean,received:n.parsedType}),g}return S(e.data)}};Q.create=s=>new Q({typeName:y.ZodBoolean,coerce:s?.coerce||!1,...v(s)});var J=class s extends x{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==f.date){let a=this._getOrReturnCtx(e);return p(a,{code:d.invalid_type,expected:f.date,received:a.parsedType}),g}if(Number.isNaN(e.data.getTime())){let a=this._getOrReturnCtx(e);return p(a,{code:d.invalid_date}),g}let n=new C,r;for(let a of this._def.checks)a.kind==="min"?e.data.getTime()<a.value&&(r=this._getOrReturnCtx(e,r),p(r,{code:d.too_small,message:a.message,inclusive:!0,exact:!1,minimum:a.value,type:"date"}),n.dirty()):a.kind==="max"?e.data.getTime()>a.value&&(r=this._getOrReturnCtx(e,r),p(r,{code:d.too_big,message:a.message,inclusive:!0,exact:!1,maximum:a.value,type:"date"}),n.dirty()):_.assertNever(a);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new s({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:m.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:m.toString(t)})}get minDate(){let e=null;for(let t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(let t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}};J.create=s=>new J({checks:[],coerce:s?.coerce||!1,typeName:y.ZodDate,...v(s)});var ue=class extends x{_parse(e){if(this._getType(e)!==f.symbol){let n=this._getOrReturnCtx(e);return p(n,{code:d.invalid_type,expected:f.symbol,received:n.parsedType}),g}return S(e.data)}};ue.create=s=>new ue({typeName:y.ZodSymbol,...v(s)});var G=class extends x{_parse(e){if(this._getType(e)!==f.undefined){let n=this._getOrReturnCtx(e);return p(n,{code:d.invalid_type,expected:f.undefined,received:n.parsedType}),g}return S(e.data)}};G.create=s=>new G({typeName:y.ZodUndefined,...v(s)});var Y=class extends x{_parse(e){if(this._getType(e)!==f.null){let n=this._getOrReturnCtx(e);return p(n,{code:d.invalid_type,expected:f.null,received:n.parsedType}),g}return S(e.data)}};Y.create=s=>new Y({typeName:y.ZodNull,...v(s)});var U=class extends x{constructor(){super(...arguments),this._any=!0}_parse(e){return S(e.data)}};U.create=s=>new U({typeName:y.ZodAny,...v(s)});var P=class extends x{constructor(){super(...arguments),this._unknown=!0}_parse(e){return S(e.data)}};P.create=s=>new P({typeName:y.ZodUnknown,...v(s)});var L=class extends x{_parse(e){let t=this._getOrReturnCtx(e);return p(t,{code:d.invalid_type,expected:f.never,received:t.parsedType}),g}};L.create=s=>new L({typeName:y.ZodNever,...v(s)});var he=class extends x{_parse(e){if(this._getType(e)!==f.undefined){let n=this._getOrReturnCtx(e);return p(n,{code:d.invalid_type,expected:f.void,received:n.parsedType}),g}return S(e.data)}};he.create=s=>new he({typeName:y.ZodVoid,...v(s)});var W=class s extends x{_parse(e){let{ctx:t,status:n}=this._processInputParams(e),r=this._def;if(t.parsedType!==f.array)return p(t,{code:d.invalid_type,expected:f.array,received:t.parsedType}),g;if(r.exactLength!==null){let i=t.data.length>r.exactLength.value,o=t.data.length<r.exactLength.value;(i||o)&&(p(t,{code:i?d.too_big:d.too_small,minimum:o?r.exactLength.value:void 0,maximum:i?r.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:r.exactLength.message}),n.dirty())}if(r.minLength!==null&&t.data.length<r.minLength.value&&(p(t,{code:d.too_small,minimum:r.minLength.value,type:"array",inclusive:!0,exact:!1,message:r.minLength.message}),n.dirty()),r.maxLength!==null&&t.data.length>r.maxLength.value&&(p(t,{code:d.too_big,maximum:r.maxLength.value,type:"array",inclusive:!0,exact:!1,message:r.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((i,o)=>r.type._parseAsync(new A(t,i,t.path,o)))).then(i=>C.mergeArray(n,i));let a=[...t.data].map((i,o)=>r.type._parseSync(new A(t,i,t.path,o)));return C.mergeArray(n,a)}get element(){return this._def.type}min(e,t){return new s({...this._def,minLength:{value:e,message:m.toString(t)}})}max(e,t){return new s({...this._def,maxLength:{value:e,message:m.toString(t)}})}length(e,t){return new s({...this._def,exactLength:{value:e,message:m.toString(t)}})}nonempty(e){return this.min(1,e)}};W.create=(s,e)=>new W({type:s,minLength:null,maxLength:null,exactLength:null,typeName:y.ZodArray,...v(e)});function le(s){if(s instanceof E){let e={};for(let t in s.shape){let n=s.shape[t];e[t]=z.create(le(n))}return new E({...s._def,shape:()=>e})}else return s instanceof W?new W({...s._def,type:le(s.element)}):s instanceof z?z.create(le(s.unwrap())):s instanceof R?R.create(le(s.unwrap())):s instanceof O?O.create(s.items.map(e=>le(e))):s}var E=class s extends x{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;let e=this._def.shape(),t=_.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==f.object){let l=this._getOrReturnCtx(e);return p(l,{code:d.invalid_type,expected:f.object,received:l.parsedType}),g}let{status:n,ctx:r}=this._processInputParams(e),{shape:a,keys:i}=this._getCached(),o=[];if(!(this._def.catchall instanceof L&&this._def.unknownKeys==="strip"))for(let l in r.data)i.includes(l)||o.push(l);let c=[];for(let l of i){let h=a[l],k=r.data[l];c.push({key:{status:"valid",value:l},value:h._parse(new A(r,k,r.path,l)),alwaysSet:l in r.data})}if(this._def.catchall instanceof L){let l=this._def.unknownKeys;if(l==="passthrough")for(let h of o)c.push({key:{status:"valid",value:h},value:{status:"valid",value:r.data[h]}});else if(l==="strict")o.length>0&&(p(r,{code:d.unrecognized_keys,keys:o}),n.dirty());else if(l!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{let l=this._def.catchall;for(let h of o){let k=r.data[h];c.push({key:{status:"valid",value:h},value:l._parse(new A(r,k,r.path,h)),alwaysSet:h in r.data})}}return r.common.async?Promise.resolve().then(async()=>{let l=[];for(let h of c){let k=await h.key,w=await h.value;l.push({key:k,value:w,alwaysSet:h.alwaysSet})}return l}).then(l=>C.mergeObjectSync(n,l)):C.mergeObjectSync(n,c)}get shape(){return this._def.shape()}strict(e){return m.errToObj,new s({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{let r=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:m.errToObj(e).message??r}:{message:r}}}:{}})}strip(){return new s({...this._def,unknownKeys:"strip"})}passthrough(){return new s({...this._def,unknownKeys:"passthrough"})}extend(e){return new s({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new s({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:y.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new s({...this._def,catchall:e})}pick(e){let t={};for(let n of _.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new s({...this._def,shape:()=>t})}omit(e){let t={};for(let n of _.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new s({...this._def,shape:()=>t})}deepPartial(){return le(this)}partial(e){let t={};for(let n of _.objectKeys(this.shape)){let r=this.shape[n];e&&!e[n]?t[n]=r:t[n]=r.optional()}return new s({...this._def,shape:()=>t})}required(e){let t={};for(let n of _.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let a=this.shape[n];for(;a instanceof z;)a=a._def.innerType;t[n]=a}return new s({...this._def,shape:()=>t})}keyof(){return tt(_.objectKeys(this.shape))}};E.create=(s,e)=>new E({shape:()=>s,unknownKeys:"strip",catchall:L.create(),typeName:y.ZodObject,...v(e)});E.strictCreate=(s,e)=>new E({shape:()=>s,unknownKeys:"strict",catchall:L.create(),typeName:y.ZodObject,...v(e)});E.lazycreate=(s,e)=>new E({shape:s,unknownKeys:"strip",catchall:L.create(),typeName:y.ZodObject,...v(e)});var K=class extends x{_parse(e){let{ctx:t}=this._processInputParams(e),n=this._def.options;function r(a){for(let o of a)if(o.result.status==="valid")return o.result;for(let o of a)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;let i=a.map(o=>new T(o.ctx.common.issues));return p(t,{code:d.invalid_union,unionErrors:i}),g}if(t.common.async)return Promise.all(n.map(async a=>{let i={...t,common:{...t.common,issues:[]},parent:null};return{result:await a._parseAsync({data:t.data,path:t.path,parent:i}),ctx:i}})).then(r);{let a,i=[];for(let c of n){let l={...t,common:{...t.common,issues:[]},parent:null},h=c._parseSync({data:t.data,path:t.path,parent:l});if(h.status==="valid")return h;h.status==="dirty"&&!a&&(a={result:h,ctx:l}),l.common.issues.length&&i.push(l.common.issues)}if(a)return t.common.issues.push(...a.ctx.common.issues),a.result;let o=i.map(c=>new T(c));return p(t,{code:d.invalid_union,unionErrors:o}),g}}get options(){return this._def.options}};K.create=(s,e)=>new K({options:s,typeName:y.ZodUnion,...v(e)});var $=s=>s instanceof ee?$(s.schema):s instanceof M?$(s.innerType()):s instanceof te?[s.value]:s instanceof se?s.options:s instanceof ne?_.objectValues(s.enum):s instanceof re?$(s._def.innerType):s instanceof G?[void 0]:s instanceof Y?[null]:s instanceof z?[void 0,...$(s.unwrap())]:s instanceof R?[null,...$(s.unwrap())]:s instanceof ye||s instanceof ie?$(s.unwrap()):s instanceof ae?$(s._def.innerType):[],_e=class s extends x{_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==f.object)return p(t,{code:d.invalid_type,expected:f.object,received:t.parsedType}),g;let n=this.discriminator,r=t.data[n],a=this.optionsMap.get(r);return a?t.common.async?a._parseAsync({data:t.data,path:t.path,parent:t}):a._parseSync({data:t.data,path:t.path,parent:t}):(p(t,{code:d.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),g)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,n){let r=new Map;for(let a of t){let i=$(a.shape[e]);if(!i.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(let o of i){if(r.has(o))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);r.set(o,a)}}return new s({typeName:y.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:r,...v(n)})}};function Ze(s,e){let t=N(s),n=N(e);if(s===e)return{valid:!0,data:s};if(t===f.object&&n===f.object){let r=_.objectKeys(e),a=_.objectKeys(s).filter(o=>r.indexOf(o)!==-1),i={...s,...e};for(let o of a){let c=Ze(s[o],e[o]);if(!c.valid)return{valid:!1};i[o]=c.data}return{valid:!0,data:i}}else if(t===f.array&&n===f.array){if(s.length!==e.length)return{valid:!1};let r=[];for(let a=0;a<s.length;a++){let i=s[a],o=e[a],c=Ze(i,o);if(!c.valid)return{valid:!1};r.push(c.data)}return{valid:!0,data:r}}else return t===f.date&&n===f.date&&+s==+e?{valid:!0,data:s}:{valid:!1}}var X=class extends x{_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=(a,i)=>{if(ve(a)||ve(i))return g;let o=Ze(a.value,i.value);return o.valid?((xe(a)||xe(i))&&t.dirty(),{status:t.value,value:o.data}):(p(n,{code:d.invalid_intersection_types}),g)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([a,i])=>r(a,i)):r(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}};X.create=(s,e,t)=>new X({left:s,right:e,typeName:y.ZodIntersection,...v(t)});var O=class s extends x{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==f.array)return p(n,{code:d.invalid_type,expected:f.array,received:n.parsedType}),g;if(n.data.length<this._def.items.length)return p(n,{code:d.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),g;!this._def.rest&&n.data.length>this._def.items.length&&(p(n,{code:d.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());let a=[...n.data].map((i,o)=>{let c=this._def.items[o]||this._def.rest;return c?c._parse(new A(n,i,n.path,o)):null}).filter(i=>!!i);return n.common.async?Promise.all(a).then(i=>C.mergeArray(t,i)):C.mergeArray(t,a)}get items(){return this._def.items}rest(e){return new s({...this._def,rest:e})}};O.create=(s,e)=>{if(!Array.isArray(s))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new O({items:s,typeName:y.ZodTuple,rest:null,...v(e)})};var ke=class s extends x{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==f.object)return p(n,{code:d.invalid_type,expected:f.object,received:n.parsedType}),g;let r=[],a=this._def.keyType,i=this._def.valueType;for(let o in n.data)r.push({key:a._parse(new A(n,o,n.path,o)),value:i._parse(new A(n,n.data[o],n.path,o)),alwaysSet:o in n.data});return n.common.async?C.mergeObjectAsync(t,r):C.mergeObjectSync(t,r)}get element(){return this._def.valueType}static create(e,t,n){return t instanceof x?new s({keyType:e,valueType:t,typeName:y.ZodRecord,...v(n)}):new s({keyType:Z.create(),valueType:e,typeName:y.ZodRecord,...v(t)})}},pe=class extends x{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==f.map)return p(n,{code:d.invalid_type,expected:f.map,received:n.parsedType}),g;let r=this._def.keyType,a=this._def.valueType,i=[...n.data.entries()].map(([o,c],l)=>({key:r._parse(new A(n,o,n.path,[l,"key"])),value:a._parse(new A(n,c,n.path,[l,"value"]))}));if(n.common.async){let o=new Map;return Promise.resolve().then(async()=>{for(let c of i){let l=await c.key,h=await c.value;if(l.status==="aborted"||h.status==="aborted")return g;(l.status==="dirty"||h.status==="dirty")&&t.dirty(),o.set(l.value,h.value)}return{status:t.value,value:o}})}else{let o=new Map;for(let c of i){let l=c.key,h=c.value;if(l.status==="aborted"||h.status==="aborted")return g;(l.status==="dirty"||h.status==="dirty")&&t.dirty(),o.set(l.value,h.value)}return{status:t.value,value:o}}}};pe.create=(s,e,t)=>new pe({valueType:e,keyType:s,typeName:y.ZodMap,...v(t)});var fe=class s extends x{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==f.set)return p(n,{code:d.invalid_type,expected:f.set,received:n.parsedType}),g;let r=this._def;r.minSize!==null&&n.data.size<r.minSize.value&&(p(n,{code:d.too_small,minimum:r.minSize.value,type:"set",inclusive:!0,exact:!1,message:r.minSize.message}),t.dirty()),r.maxSize!==null&&n.data.size>r.maxSize.value&&(p(n,{code:d.too_big,maximum:r.maxSize.value,type:"set",inclusive:!0,exact:!1,message:r.maxSize.message}),t.dirty());let a=this._def.valueType;function i(c){let l=new Set;for(let h of c){if(h.status==="aborted")return g;h.status==="dirty"&&t.dirty(),l.add(h.value)}return{status:t.value,value:l}}let o=[...n.data.values()].map((c,l)=>a._parse(new A(n,c,n.path,l)));return n.common.async?Promise.all(o).then(c=>i(c)):i(o)}min(e,t){return new s({...this._def,minSize:{value:e,message:m.toString(t)}})}max(e,t){return new s({...this._def,maxSize:{value:e,message:m.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}};fe.create=(s,e)=>new fe({valueType:s,minSize:null,maxSize:null,typeName:y.ZodSet,...v(e)});var we=class s extends x{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==f.function)return p(t,{code:d.invalid_type,expected:f.function,received:t.parsedType}),g;function n(o,c){return ge({data:o,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,ce(),I].filter(l=>!!l),issueData:{code:d.invalid_arguments,argumentsError:c}})}function r(o,c){return ge({data:o,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,ce(),I].filter(l=>!!l),issueData:{code:d.invalid_return_type,returnTypeError:c}})}let a={errorMap:t.common.contextualErrorMap},i=t.data;if(this._def.returns instanceof B){let o=this;return S(async function(...c){let l=new T([]),h=await o._def.args.parseAsync(c,a).catch(We=>{throw l.addIssue(n(c,We)),l}),k=await Reflect.apply(i,this,h);return await o._def.returns._def.type.parseAsync(k,a).catch(We=>{throw l.addIssue(r(k,We)),l})})}else{let o=this;return S(function(...c){let l=o._def.args.safeParse(c,a);if(!l.success)throw new T([n(c,l.error)]);let h=Reflect.apply(i,this,l.data),k=o._def.returns.safeParse(h,a);if(!k.success)throw new T([r(h,k.error)]);return k.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...e){return new s({...this._def,args:O.create(e).rest(P.create())})}returns(e){return new s({...this._def,returns:e})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(e,t,n){return new s({args:e||O.create([]).rest(P.create()),returns:t||P.create(),typeName:y.ZodFunction,...v(n)})}},ee=class extends x{get schema(){return this._def.getter()}_parse(e){let{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}};ee.create=(s,e)=>new ee({getter:s,typeName:y.ZodLazy,...v(e)});var te=class extends x{_parse(e){if(e.data!==this._def.value){let t=this._getOrReturnCtx(e);return p(t,{received:t.data,code:d.invalid_literal,expected:this._def.value}),g}return{status:"valid",value:e.data}}get value(){return this._def.value}};te.create=(s,e)=>new te({value:s,typeName:y.ZodLiteral,...v(e)});function tt(s,e){return new se({values:s,typeName:y.ZodEnum,...v(e)})}var se=class s extends x{_parse(e){if(typeof e.data!="string"){let t=this._getOrReturnCtx(e),n=this._def.values;return p(t,{expected:_.joinValues(n),received:t.parsedType,code:d.invalid_type}),g}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){let t=this._getOrReturnCtx(e),n=this._def.values;return p(t,{received:t.data,code:d.invalid_enum_value,options:n}),g}return S(e.data)}get options(){return this._def.values}get enum(){let e={};for(let t of this._def.values)e[t]=t;return e}get Values(){let e={};for(let t of this._def.values)e[t]=t;return e}get Enum(){let e={};for(let t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return s.create(e,{...this._def,...t})}exclude(e,t=this._def){return s.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}};se.create=tt;var ne=class extends x{_parse(e){let t=_.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==f.string&&n.parsedType!==f.number){let r=_.objectValues(t);return p(n,{expected:_.joinValues(r),received:n.parsedType,code:d.invalid_type}),g}if(this._cache||(this._cache=new Set(_.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){let r=_.objectValues(t);return p(n,{received:n.data,code:d.invalid_enum_value,options:r}),g}return S(e.data)}get enum(){return this._def.values}};ne.create=(s,e)=>new ne({values:s,typeName:y.ZodNativeEnum,...v(e)});var B=class extends x{unwrap(){return this._def.type}_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==f.promise&&t.common.async===!1)return p(t,{code:d.invalid_type,expected:f.promise,received:t.parsedType}),g;let n=t.parsedType===f.promise?t.data:Promise.resolve(t.data);return S(n.then(r=>this._def.type.parseAsync(r,{path:t.path,errorMap:t.common.contextualErrorMap})))}};B.create=(s,e)=>new B({type:s,typeName:y.ZodPromise,...v(e)});var M=class extends x{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===y.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=this._def.effect||null,a={addIssue:i=>{p(n,i),i.fatal?t.abort():t.dirty()},get path(){return n.path}};if(a.addIssue=a.addIssue.bind(a),r.type==="preprocess"){let i=r.transform(n.data,a);if(n.common.async)return Promise.resolve(i).then(async o=>{if(t.value==="aborted")return g;let c=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return c.status==="aborted"?g:c.status==="dirty"?V(c.value):t.value==="dirty"?V(c.value):c});{if(t.value==="aborted")return g;let o=this._def.schema._parseSync({data:i,path:n.path,parent:n});return o.status==="aborted"?g:o.status==="dirty"?V(o.value):t.value==="dirty"?V(o.value):o}}if(r.type==="refinement"){let i=o=>{let c=r.refinement(o,a);if(n.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){let o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?g:(o.status==="dirty"&&t.dirty(),i(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?g:(o.status==="dirty"&&t.dirty(),i(o.value).then(()=>({status:t.value,value:o.value}))))}if(r.type==="transform")if(n.common.async===!1){let i=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!D(i))return g;let o=r.transform(i.value,a);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(i=>D(i)?Promise.resolve(r.transform(i.value,a)).then(o=>({status:t.value,value:o})):g);_.assertNever(r)}};M.create=(s,e,t)=>new M({schema:s,typeName:y.ZodEffects,effect:e,...v(t)});M.createWithPreprocess=(s,e,t)=>new M({schema:e,effect:{type:"preprocess",transform:s},typeName:y.ZodEffects,...v(t)});var z=class extends x{_parse(e){return this._getType(e)===f.undefined?S(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};z.create=(s,e)=>new z({innerType:s,typeName:y.ZodOptional,...v(e)});var R=class extends x{_parse(e){return this._getType(e)===f.null?S(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};R.create=(s,e)=>new R({innerType:s,typeName:y.ZodNullable,...v(e)});var re=class extends x{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return t.parsedType===f.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}};re.create=(s,e)=>new re({innerType:s,typeName:y.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...v(e)});var ae=class extends x{_parse(e){let{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},r=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return de(r)?r.then(a=>({status:"valid",value:a.status==="valid"?a.value:this._def.catchValue({get error(){return new T(n.common.issues)},input:n.data})})):{status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new T(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}};ae.create=(s,e)=>new ae({innerType:s,typeName:y.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...v(e)});var me=class extends x{_parse(e){if(this._getType(e)!==f.nan){let n=this._getOrReturnCtx(e);return p(n,{code:d.invalid_type,expected:f.nan,received:n.parsedType}),g}return{status:"valid",value:e.data}}};me.create=s=>new me({typeName:y.ZodNaN,...v(s)});var ts=Symbol("zod_brand"),ye=class extends x{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}},be=class s extends x{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{let a=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return a.status==="aborted"?g:a.status==="dirty"?(t.dirty(),V(a.value)):this._def.out._parseAsync({data:a.value,path:n.path,parent:n})})();{let r=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?g:r.status==="dirty"?(t.dirty(),{status:"dirty",value:r.value}):this._def.out._parseSync({data:r.value,path:n.path,parent:n})}}static create(e,t){return new s({in:e,out:t,typeName:y.ZodPipeline})}},ie=class extends x{_parse(e){let t=this._def.innerType._parse(e),n=r=>(D(r)&&(r.value=Object.freeze(r.value)),r);return de(t)?t.then(r=>n(r)):n(t)}unwrap(){return this._def.innerType}};ie.create=(s,e)=>new ie({innerType:s,typeName:y.ZodReadonly,...v(e)});function Ye(s,e){let t=typeof s=="function"?s(e):typeof s=="string"?{message:s}:s;return typeof t=="string"?{message:t}:t}function st(s,e={},t){return s?U.create().superRefine((n,r)=>{let a=s(n);if(a instanceof Promise)return a.then(i=>{if(!i){let o=Ye(e,n),c=o.fatal??t??!0;r.addIssue({code:"custom",...o,fatal:c})}});if(!a){let i=Ye(e,n),o=i.fatal??t??!0;r.addIssue({code:"custom",...i,fatal:o})}}):U.create()}var ss={object:E.lazycreate},y;(function(s){s.ZodString="ZodString",s.ZodNumber="ZodNumber",s.ZodNaN="ZodNaN",s.ZodBigInt="ZodBigInt",s.ZodBoolean="ZodBoolean",s.ZodDate="ZodDate",s.ZodSymbol="ZodSymbol",s.ZodUndefined="ZodUndefined",s.ZodNull="ZodNull",s.ZodAny="ZodAny",s.ZodUnknown="ZodUnknown",s.ZodNever="ZodNever",s.ZodVoid="ZodVoid",s.ZodArray="ZodArray",s.ZodObject="ZodObject",s.ZodUnion="ZodUnion",s.ZodDiscriminatedUnion="ZodDiscriminatedUnion",s.ZodIntersection="ZodIntersection",s.ZodTuple="ZodTuple",s.ZodRecord="ZodRecord",s.ZodMap="ZodMap",s.ZodSet="ZodSet",s.ZodFunction="ZodFunction",s.ZodLazy="ZodLazy",s.ZodLiteral="ZodLiteral",s.ZodEnum="ZodEnum",s.ZodEffects="ZodEffects",s.ZodNativeEnum="ZodNativeEnum",s.ZodOptional="ZodOptional",s.ZodNullable="ZodNullable",s.ZodDefault="ZodDefault",s.ZodCatch="ZodCatch",s.ZodPromise="ZodPromise",s.ZodBranded="ZodBranded",s.ZodPipeline="ZodPipeline",s.ZodReadonly="ZodReadonly"})(y||(y={}));var ns=(s,e={message:`Input not instance of ${s.name}`})=>st(t=>t instanceof s,e),nt=Z.create,rt=F.create,rs=me.create,as=q.create,at=Q.create,is=J.create,os=ue.create,cs=G.create,ds=Y.create,ls=U.create,us=P.create,hs=L.create,ps=he.create,fs=W.create,ms=E.create,gs=E.strictCreate,ys=K.create,bs=_e.create,vs=X.create,xs=O.create,_s=ke.create,ks=pe.create,ws=fe.create,Cs=we.create,Ss=ee.create,Ts=te.create,Es=se.create,zs=ne.create,As=B.create,Ms=M.create,Ls=z.create,Ns=R.create,Os=M.createWithPreprocess,Rs=be.create,js=()=>nt().optional(),Is=()=>rt().optional(),$s=()=>at().optional(),Ps={string:(s=>Z.create({...s,coerce:!0})),number:(s=>F.create({...s,coerce:!0})),boolean:(s=>Q.create({...s,coerce:!0})),bigint:(s=>q.create({...s,coerce:!0})),date:(s=>J.create({...s,coerce:!0}))};var Ws=g;var Mn=u.enum(["nl","en"]),it=u.enum(["low","medium","high"]),Ue=u.object({title:u.string().min(1),url:u.string().url()}),ot=u.object({kind:u.enum(["link","tel","share"]),label:u.string().min(1),href:u.string().optional()}),Hs=u.object({id:u.string(),role:u.enum(["user","assistant"]),content:u.string()}),Ln=u.object({messages:u.array(Hs),context:u.string().optional()}),ct=u.object({question:u.string().min(1),answer:u.string().min(1),sentiment:u.enum(["up","down"]),reason:u.string().optional(),sources:u.array(Ue).optional()}),dt=u.object({blocked:u.boolean().optional(),fallback:u.boolean().optional(),confidence:it.optional(),reason:u.string().optional(),message:u.string().min(1),suggestions:u.array(u.string().min(1)).optional(),handoffActions:u.array(ot).optional()}),lt=u.discriminatedUnion("type",[u.object({type:u.literal("suggestions"),suggestions:u.array(u.string().min(1))}),u.object({type:u.literal("handoffActions"),actions:u.array(ot)}),u.object({type:u.literal("confidence"),confidence:it}),u.object({type:u.literal("retracted"),message:u.string().min(1)})]),ut=u.object({phone:u.string().optional(),phoneHours:u.string().optional(),url:u.string().url().optional(),email:u.string().email().optional()}),ht=u.object({theme:u.object({primaryColor:u.string().optional(),title:u.string().optional(),subtitle:u.string().optional(),avatarUrl:u.string().optional()}).optional(),bubbleMessage:u.string().optional(),bubbleDelay:u.number().int().positive().optional(),welcomeMessage:u.string().optional(),starterQuestions:u.array(u.string()).optional(),escalation:ut.optional()}),Ds=u.object({name:u.string().min(1),guardrailsPath:u.string().min(1),dbPath:u.string().min(1),scrapeUrl:u.string().url(),systemPrompt:u.string().optional(),escalation:ut.optional(),welcomeMessage:u.string().optional(),starterQuestions:u.array(u.string()).optional(),widget:ht.optional(),allowedOrigins:u.array(u.string().min(1)).optional()}),Nn=u.record(u.string(),Ds),pt=u.object({tenantId:u.string().min(1),name:u.string().min(1),widget:ht}),Zs=new Set(["de","het","een","van","voor","ik","wij","maar","niet","ook","dit","dat","zijn","hebben","met","als","kan","wel","nog","meer","naar","mijn","wat","hoe","waar","wanneer","u","uw","heeft","heb","hebt","kunt","moet","moeten","welke","deze","die","dan","bij","contact","ondersteuning","product","producten","bestelling","verzending","retour","terugbetaling","aanvraag","aanvragen","helpen","hulp"]),Us=new Set(["the","and","for","you","your","with","what","how","where","when","do","can","could","should","have","has","need","needs","support","contact","product","products","order","shipping","return","returns","refund","request","pricing","plan","plans","account","help","billing"]);function ft(s){return Be([s])}function Be(s){let e=s.flatMap(r=>r.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu," ").split(/\s+/).filter(Boolean));if(e.length===0)return"en";let t=0,n=0;for(let r of e)Zs.has(r)&&t++,Us.has(r)&&n++;return t===0&&n===0||n>t?"en":t>n?"nl":"en"}function Ve(s){return s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,"").trim()}function mt(s,e){let t=e==="en"?{call:"Call us",contact:"Open contact page",share:"Share conversation"}:{call:"Bel ons",contact:"Open contactpagina",share:"Stuur gesprek mee"},n=[];return s?.phone&&n.push({kind:"tel",label:t.call,href:`tel:${s.phone.replace(/[^\d+]/g,"")}`}),s?.url&&n.push({kind:"link",label:t.contact,href:s.url}),n.push({kind:"share",label:t.share}),n}var Fe={primaryColor:"#6366f1",textColor:"#1f2937",backgroundColor:"#ffffff",position:"bottom-right",title:"Chat with us",subtitle:"",avatarUrl:"",bubbleSize:60,windowWidth:400,windowHeight:600,borderRadius:16,fontFamily:"system-ui, -apple-system, sans-serif"};function Ce(s){if(!s)return{...Fe};let e={};for(let[t,n]of Object.entries(s))n!==void 0&&(e[t]=n);return{...Fe,...e}}function gt(s,e){s.style.setProperty("--zm-primary",e.primaryColor),s.style.setProperty("--zm-primary-hover",Bs(e.primaryColor,15)),s.style.setProperty("--zm-text",e.textColor),s.style.setProperty("--zm-bg",e.backgroundColor),s.style.setProperty("--zm-bg-secondary","#f3f4f6"),s.style.setProperty("--zm-border","#e5e7eb"),s.style.setProperty("--zm-radius",`${e.borderRadius}px`),s.style.setProperty("--zm-font",e.fontFamily),s.style.setProperty("--zm-bubble-size",`${e.bubbleSize}px`),s.style.setProperty("--zm-window-width",`${e.windowWidth}px`),s.style.setProperty("--zm-window-height",`${e.windowHeight}px`)}function Bs(s,e){let t=parseInt(s.replace("#",""),16),n=Math.max(0,(t>>16)-Math.round(2.55*e)),r=Math.max(0,(t>>8&255)-Math.round(2.55*e)),a=Math.max(0,(t&255)-Math.round(2.55*e));return`#${(n<<16|r<<8|a).toString(16).padStart(6,"0")}`}var yt=`
  :host {
    all: initial;
    display: block;
    position: fixed;
    z-index: 2147483647;
    font-family: var(--zm-font);
    color: var(--zm-text);
    font-size: 14px;
    line-height: 1.5;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .chattr-bubble,
  .zm-bubble {
    position: fixed;
    bottom: 20px;
    width: var(--zm-bubble-size);
    height: var(--zm-bubble-size);
    border-radius: 50%;
    background: var(--zm-primary);
    color: white;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: transform 0.2s ease, background 0.2s ease;
    z-index: 2147483647;
  }

  .chattr-bubble:hover,
  .zm-bubble:hover {
    transform: scale(1.05);
    background: var(--zm-primary-hover);
  }

  .chattr-bubble.bottom-right,
  .zm-bubble.bottom-right {
    right: 20px;
  }

  .chattr-bubble.bottom-left,
  .zm-bubble.bottom-left {
    left: 20px;
  }

  .zm-window {
    position: fixed;
    bottom: 90px;
    width: var(--zm-window-width);
    height: var(--zm-window-height);
    max-height: calc(100vh - 120px);
    background: var(--zm-bg);
    border-radius: var(--zm-radius);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    opacity: 0;
    transform: translateY(10px) scale(0.95);
    transition: opacity 0.2s ease, transform 0.2s ease;
    pointer-events: none;
    z-index: 2147483646;
  }

  .zm-window.open {
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
  }

  .zm-window.bottom-right {
    right: 20px;
  }

  .zm-window.bottom-left {
    left: 20px;
  }

  .zm-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    background: var(--zm-primary);
    color: white;
    flex-shrink: 0;
  }

  .zm-header-info {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .zm-header-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .zm-header-avatar img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }

  .zm-header-text h3 {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
    line-height: 1.3;
  }

  .zm-header-text p {
    font-size: 12px;
    opacity: 0.8;
    margin: 0;
    line-height: 1.3;
  }

  .zm-close {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.8;
    transition: opacity 0.15s ease;
  }

  .zm-close:hover {
    opacity: 1;
  }

  .zm-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .zm-messages::-webkit-scrollbar {
    width: 4px;
  }

  .zm-messages::-webkit-scrollbar-thumb {
    background: var(--zm-border);
    border-radius: 2px;
  }

  .zm-message {
    display: flex;
    gap: 8px;
    max-width: 85%;
    flex-direction: column;
  }

  .zm-message.user {
    align-self: flex-end;
  }

  .zm-message-bubble {
    padding: 10px 14px;
    border-radius: 12px;
    word-break: break-word;
  }

  .zm-message.assistant .zm-message-bubble {
    background: var(--zm-bg-secondary);
    color: var(--zm-text);
    border-bottom-left-radius: 4px;
    min-height: 41px;
    box-sizing: border-box;
  }

  .zm-message.user .zm-message-bubble {
    background: var(--zm-primary);
    color: white;
    border-bottom-right-radius: 4px;
  }

  .zm-message-meta {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
  }

  .zm-message-meta:empty {
    display: none;
  }

  .zm-meta-label {
    display: block;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #6b7280;
    margin-bottom: 6px;
  }

  .zm-source-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .zm-source-card {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #fbfcfd;
    border: 1px solid var(--zm-border);
    color: var(--zm-text);
    text-decoration: none;
  }

  .zm-source-card strong {
    font-size: 12px;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .zm-source-card span {
    font-size: 11px;
    color: #6b7280;
    word-break: break-word;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .zm-source-toggle {
    align-self: flex-start;
    border: none;
    background: none;
    color: var(--zm-primary);
    padding: 0;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }

  .zm-chip-group,
  .zm-feedback {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .zm-chip-group .zm-meta-label,
  .zm-feedback .zm-meta-label {
    width: 100%;
    margin-bottom: 0;
  }

  .zm-chip-button,
  .zm-action-button,
  .zm-feedback-button {
    border: 1px solid var(--zm-border);
    background: white;
    color: var(--zm-text);
    border-radius: 999px;
    padding: 8px 12px;
    font-size: 12px;
    line-height: 1.2;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
  }

  .zm-chip-button:hover,
  .zm-action-button:hover,
  .zm-feedback-button:hover,
  .zm-source-card:hover {
    border-color: var(--zm-primary);
  }

  .zm-action-button {
    background: var(--zm-primary);
    border-color: var(--zm-primary);
    color: white;
  }

  .zm-action-button:hover {
    background: var(--zm-primary-hover);
    border-color: var(--zm-primary-hover);
  }

  .zm-feedback-button.active {
    background: var(--zm-bg-secondary);
    border-color: var(--zm-primary);
    color: var(--zm-text);
  }

  .zm-message-bubble p {
    margin: 0 0 8px 0;
  }

  .zm-message-bubble p:last-child {
    margin-bottom: 0;
  }

  .zm-message-bubble code {
    background: rgba(0, 0, 0, 0.06);
    padding: 2px 5px;
    border-radius: 3px;
    font-size: 13px;
    font-family: "SF Mono", Consolas, monospace;
  }

  .zm-message-bubble pre {
    background: #1e1e2e;
    color: #cdd6f4;
    padding: 12px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 8px 0;
    font-size: 13px;
  }

  .zm-message-bubble pre code {
    background: none;
    padding: 0;
    color: inherit;
  }

  .zm-message-bubble ul, .zm-message-bubble ol {
    padding-left: 20px;
    margin: 4px 0;
  }

  .zm-message-bubble a {
    color: var(--zm-primary);
    text-decoration: underline;
  }

  .zm-message.user .zm-message-bubble a {
    color: white;
  }

  .zm-input-area {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--zm-border);
    background: var(--zm-bg);
    flex-shrink: 0;
  }

  .zm-input {
    flex: 1;
    border: 1px solid var(--zm-border);
    border-radius: 12px;
    padding: 10px 14px;
    font-size: 14px;
    font-family: var(--zm-font);
    resize: none;
    outline: none;
    max-height: 120px;
    line-height: 1.4;
    background: var(--zm-bg);
    color: var(--zm-text);
    transition: border-color 0.15s ease;
  }

  .zm-input:focus {
    border-color: var(--zm-primary);
  }

  .zm-input::placeholder {
    color: #9ca3af;
  }

  .zm-send {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--zm-primary);
    color: white;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.15s ease, opacity 0.15s ease;
  }

  .zm-send:hover {
    background: var(--zm-primary-hover);
  }

  .zm-send:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .zm-typing {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 21px;
  }

  .zm-typing span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #9ca3af;
    animation: zm-bounce 1.4s ease-in-out infinite;
  }

  .zm-typing span:nth-child(2) {
    animation-delay: 0.2s;
  }

  .zm-typing span:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes zm-bounce {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-4px); }
  }

  .zm-error {
    text-align: center;
    padding: 8px 12px;
    background: #fef2f2;
    color: #dc2626;
    border-radius: 8px;
    font-size: 13px;
  }

  .zm-error button {
    background: none;
    border: none;
    color: #dc2626;
    text-decoration: underline;
    cursor: pointer;
    font-size: 13px;
    padding: 0;
    margin-left: 4px;
  }

  /* Proactive nudge bubble */
  .zm-nudge {
    position: fixed;
    bottom: calc(20px + var(--zm-bubble-size) + 12px);
    max-width: 240px;
    min-height: 48px;
    padding: 12px 32px 12px 16px;
    background: white;
    color: var(--zm-text);
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;
    animation: zm-nudge-in 0.3s ease;
    z-index: 2147483646;
  }

  .zm-nudge.bottom-right {
    right: 20px;
  }

  .zm-nudge.bottom-left {
    left: 20px;
  }

  .zm-nudge::after {
    content: "";
    position: absolute;
    bottom: -12px;
    width: 0;
    height: 0;
    border: 6px solid transparent;
  }

  .zm-nudge.bottom-right::after {
    right: 24px;
    border-top-color: white;
  }

  .zm-nudge.bottom-left::after {
    left: 24px;
    border-top-color: white;
  }

  .zm-nudge p {
    margin: 0;
  }

  .zm-nudge-close {
    position: absolute;
    top: 4px;
    right: 6px;
    background: none;
    border: none;
    font-size: 16px;
    color: #9ca3af;
    cursor: pointer;
    padding: 2px 4px;
    line-height: 1;
  }

  .zm-nudge-close:hover {
    color: var(--zm-text);
  }

  @keyframes zm-nudge-in {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 480px) {
    .zm-nudge {
      bottom: calc(20px + var(--zm-bubble-size) + 12px);
      max-width: min(280px, calc(100vw - 32px));
    }

    .zm-nudge.bottom-right {
      right: 20px;
    }

    .zm-nudge.bottom-left {
      left: 20px;
    }

    .zm-nudge.bottom-right::after {
      right: 24px;
    }

    .zm-nudge.bottom-left::after {
      left: 24px;
    }

    .zm-window {
      width: 100vw;
      height: 100vh;
      max-height: 100vh;
      bottom: 0;
      right: 0;
      left: 0;
      border-radius: 0;
    }
  }
`;var Se=class{constructor(e){b(this,"host");b(this,"shadow");this.host=document.createElement("div"),this.host.id="chattr-root",this.shadow=this.host.attachShadow({mode:"open"});let t=document.createElement("style");t.textContent=yt,this.shadow.appendChild(t);let n=Ce(e);gt(this.host,n),document.body.appendChild(this.host)}destroy(){this.host.remove()}};var bt="http://www.w3.org/2000/svg";function Te(s,e,t){let n=document.createElementNS(bt,"svg");n.setAttribute("width",String(s)),n.setAttribute("height",String(e)),n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","2"),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round");for(let r of t)n.appendChild(r);return n}function j(s,e){let t=document.createElementNS(bt,s);for(let[n,r]of Object.entries(e))t.setAttribute(n,r);return t}function qe(){return Te(24,24,[j("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})])}function Ee(){return Te(24,24,[j("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),j("line",{x1:"6",y1:"6",x2:"18",y2:"18"})])}function vt(){return Te(20,20,[j("line",{x1:"22",y1:"2",x2:"11",y2:"13"}),j("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})])}function xt(){return Te(20,20,[j("rect",{x:"3",y:"11",width:"18",height:"10",rx:"2"}),j("circle",{cx:"12",cy:"5",r:"2"}),j("path",{d:"M12 7v4"}),j("line",{x1:"8",y1:"16",x2:"8",y2:"16"}),j("line",{x1:"16",y1:"16",x2:"16",y2:"16"})])}function oe(s,e){for(;s.firstChild;)s.removeChild(s.firstChild);s.appendChild(e())}var ze=class{constructor(e,t,n){this.position=e;this.copy=t;this.onToggle=n;b(this,"el");b(this,"nudgeEl",null);this.el=document.createElement("button"),this.el.className=`chattr-bubble ${e}`,oe(this.el,qe),this.el.setAttribute("aria-label",t.bubbleAriaLabel),this.el.addEventListener("click",()=>{this.onToggle()})}setOpen(e){oe(this.el,e?Ee:qe)}showNudge(e,t){if(this.nudgeEl)return;this.nudgeEl=document.createElement("div"),this.nudgeEl.className=`zm-nudge ${this.position}`;let n=document.createElement("p");n.textContent=e,this.nudgeEl.appendChild(n);let r=document.createElement("button");r.className="zm-nudge-close",r.setAttribute("aria-label",this.copy.closeNudgeAriaLabel),r.textContent="\xD7",r.addEventListener("click",a=>{a.stopPropagation(),this.hideNudge()}),this.nudgeEl.appendChild(r),this.nudgeEl.addEventListener("click",()=>{this.hideNudge(),t()}),this.el.parentNode?.insertBefore(this.nudgeEl,this.el)}hideNudge(){this.nudgeEl&&(this.nudgeEl.remove(),this.nudgeEl=null)}mount(e){e.appendChild(this.el)}};function _t(s){let e=new Map,t=0,n=l=>{let h=`__ZM_TOKEN_${t++}__`;return e.set(h,l),h},r=s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");r=r.replace(/```(\w*)\n([\s\S]*?)```/g,(l,h,k)=>n(`<pre><code>${k.trim()}</code></pre>`)),r=r.replace(/`([^`]+)`/g,(l,h)=>n(`<code>${h}</code>`)),r=r.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(l,h,k)=>n(`<a href="${k}" target="_blank" rel="noopener noreferrer">${h}</a>`)),r=r.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"),r=r.replace(/\*(.+?)\*/g,"<em>$1</em>"),r=r.replace(/(^|[\s(>])((?:https?:\/\/|www\.)[^\s<)]+)(?=$|[\s<),.!?])/g,(l,h,k)=>{let w=k.startsWith("www.")?`https://${k}`:k;return`${h}<a href="${w}" target="_blank" rel="noopener noreferrer">${k}</a>`}),r=r.replace(/(^|[\s(>])(\+?\d[\d \t().-]{6,}\d)(?=$|[\s<),.;!?])/g,(l,h,k)=>{let w=k.replace(/[^\d+]/g,"");return w.replace(/\D/g,"").length<8?`${h}${k}`:`${h}<a href="tel:${w}">${k}</a>`});for(let[l,h]of e)r=r.replaceAll(l,h);let a=r.split(`
`),i=[],o=!1,c="ul";for(let l of a){let h=l.trim();if(h!==""){if(/^[-*]\s+/.test(h)){(!o||c!=="ul")&&(o&&i.push(`</${c}>`),i.push("<ul>"),o=!0,c="ul"),i.push(`<li>${h.replace(/^[-*]\s+/,"")}</li>`);continue}if(/^\d+\.\s+/.test(h)){(!o||c!=="ol")&&(o&&i.push(`</${c}>`),i.push("<ol>"),o=!0,c="ol"),i.push(`<li>${h.replace(/^\d+\.\s+/,"")}</li>`);continue}o&&(i.push(`</${c}>`),o=!1),!h.startsWith("<pre>")&&!h.startsWith("</pre>")?i.push(`<p>${h}</p>`):i.push(h)}}return o&&i.push(`</${c}>`),i.join("")}var Ae=class{constructor(){b(this,"state","idle")}render(e){let t=e.feedbackQuestion??e.content,n=document.createElement("div");n.className="zm-feedback",n.setAttribute("role","group"),n.setAttribute("aria-label",e.copy.feedbackPromptLabel);let r=document.createElement("span");if(r.className="zm-meta-label",r.textContent=this.state==="submitted"?e.copy.feedbackThanksLabel:e.copy.feedbackPromptLabel,n.appendChild(r),this.state==="submitted")return n;let a=document.createElement("button");a.type="button",a.className=`zm-feedback-button ${this.state==="liked"?"active":""}`.trim(),a.textContent=e.copy.feedbackPositiveLabel,a.addEventListener("click",()=>{this.state="submitted",e.onSubmit({sentiment:"up",question:t,answer:e.content,sources:e.sources}),e.onStateChange()}),n.appendChild(a);let i=document.createElement("button");if(i.type="button",i.className=`zm-feedback-button ${this.state==="disliked"?"active":""}`.trim(),i.textContent=e.copy.feedbackNegativeLabel,i.addEventListener("click",()=>{this.state=this.state==="disliked"?"submitted":"disliked",this.state==="submitted"&&e.onSubmit({sentiment:"down",question:t,answer:e.content,sources:e.sources}),e.onStateChange()}),n.appendChild(i),this.state==="disliked")for(let o of e.copy.feedbackReasons){let c=document.createElement("button");c.type="button",c.className="zm-chip-button",c.textContent=o,c.addEventListener("click",()=>{this.state="submitted",e.onSubmit({sentiment:"down",reason:o,question:t,answer:e.content,sources:e.sources}),e.onStateChange()}),n.appendChild(c)}return n}};var Me=class{constructor(){b(this,"expanded",!1)}render(e,t,n){let r=document.createElement("div");r.className="zm-source-list",r.setAttribute("role","list"),r.setAttribute("aria-label",t.sourcesLabel);let a=document.createElement("span");a.className="zm-meta-label",a.textContent=t.sourcesLabel,r.appendChild(a);let i=this.expanded?e:e.slice(0,2);for(let o of i){let c=document.createElement("a");c.className="zm-source-card",c.href=o.url,c.target="_blank",c.rel="noopener noreferrer";let l=document.createElement("strong");l.textContent=o.title,c.appendChild(l);let h=document.createElement("span");h.textContent=this.formatUrl(o.url),h.title=o.url,c.appendChild(h),r.appendChild(c)}if(e.length>2){let o=document.createElement("button");o.type="button",o.className="zm-source-toggle",o.textContent=this.expanded?t.fewerSourcesLabel:t.moreSourcesLabel(e.length-2),o.addEventListener("click",()=>{this.expanded=!this.expanded,n()}),r.appendChild(o)}return r}formatUrl(e){try{let t=new URL(e),n=t.pathname.replace(/\/$/,"");if(!n||n==="")return t.hostname;let r=n.split("/").filter(Boolean),a=r.length>2?`/${r.slice(0,2).join("/")}/...`:n;return`${t.hostname}${a}`}catch{return e}}};function kt(s,e,t){let n=document.createElement("div");n.className="zm-chip-group",n.setAttribute("role","group"),n.setAttribute("aria-label",e.nextStepLabel);let r=document.createElement("span");r.className="zm-meta-label",r.textContent=e.nextStepLabel,n.appendChild(r);for(let a of s){let i=document.createElement("button");i.type="button",i.className="zm-chip-button",i.textContent=a,i.addEventListener("click",()=>t(a)),n.appendChild(i)}return n}function wt(s,e,t){let n=document.createElement("div");n.className="zm-chip-group",n.setAttribute("role","group"),n.setAttribute("aria-label",e.directActionLabel);let r=document.createElement("span");r.className="zm-meta-label",r.textContent=e.directActionLabel,n.appendChild(r);for(let a of s){let i=document.createElement("button");i.type="button",i.className="zm-action-button",i.textContent=a.label,i.addEventListener("click",()=>t(a)),n.appendChild(i)}return n}var Le=class{constructor(e,t){this.data=e;this.copy=t;b(this,"el");b(this,"bubbleEl");b(this,"metaEl");b(this,"_content");b(this,"feedbackRenderer",new Ae);b(this,"sourcesRenderer",new Me);this._content=e.content,this.el=document.createElement("div"),this.el.className=`zm-message ${e.role}`,this.bubbleEl=document.createElement("div"),this.bubbleEl.className="zm-message-bubble",this.metaEl=document.createElement("div"),this.metaEl.className="zm-message-meta",this.render(),this.el.appendChild(this.bubbleEl),this.el.appendChild(this.metaEl)}get content(){return this._content}appendContent(e){this._content+=e,this.render()}setContent(e){this._content=e,this.render()}setCopy(e){this.copy=e,this.renderMeta()}setLanguage(e){this.data.language=e,this.renderMeta()}setSources(e){this.data.sources=e,this.renderMeta()}setSuggestions(e,t){this.data.suggestions=e,t&&(this.data.onSuggestionSelect=t),this.renderMeta()}setHandoffActions(e,t){this.data.handoffActions=e,t&&(this.data.onHandoffAction=t),this.renderMeta()}setFeedback(e,t){this.data.feedbackEnabled=e,t?.question&&(this.data.feedbackQuestion=t.question),t?.onSubmit&&(this.data.onFeedbackSubmit=t.onSubmit),this.renderMeta()}setConfidence(e){this.data.confidence=e,this.renderMeta()}render(){this.data.role==="assistant"?this.bubbleEl.innerHTML=_t(this._content):this.bubbleEl.textContent=this._content,this.renderMeta()}renderMeta(){if(this.metaEl.replaceChildren(),this.data.role!=="assistant")return;let e=[];this.data.suggestions?.length&&this.data.onSuggestionSelect&&e.push(kt(this.data.suggestions,this.copy,this.data.onSuggestionSelect)),this.data.handoffActions?.length&&this.data.onHandoffAction&&e.push(wt(this.data.handoffActions,this.copy,this.data.onHandoffAction)),this.data.sources?.length&&e.push(this.sourcesRenderer.render(this.data.sources,this.copy,()=>this.renderMeta())),this.data.feedbackEnabled&&this.data.onFeedbackSubmit&&e.push(this.feedbackRenderer.render({content:this._content,feedbackQuestion:this.data.feedbackQuestion,sources:this.data.sources||[],copy:this.copy,onSubmit:this.data.onFeedbackSubmit,onStateChange:()=>this.renderMeta()}));for(let t of e)this.metaEl.appendChild(t)}},Ne=class{constructor(){b(this,"el");this.el=document.createElement("div"),this.el.className="zm-message assistant";let e=document.createElement("div");e.className="zm-message-bubble";let t=document.createElement("div");t.className="zm-typing";for(let n=0;n<3;n++)t.appendChild(document.createElement("span"));e.appendChild(t),this.el.appendChild(e)}};var Oe=class{constructor(e,t,n,r){this.config=e;this.copy=t;this.onSend=n;this.onClose=r;b(this,"el");b(this,"messagesEl");b(this,"inputEl");b(this,"sendBtn");b(this,"messages",[]);b(this,"typingIndicator",null);this.el=document.createElement("div"),this.el.className=`zm-window ${e.position}`,this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-label",e.title);let a=document.createElement("div");a.className="zm-header";let i=document.createElement("div");i.className="zm-header-info";let o=document.createElement("div");if(o.className="zm-header-avatar",e.avatarUrl){let w=document.createElement("img");w.src=e.avatarUrl,w.alt="Avatar",o.appendChild(w)}else oe(o,xt);i.appendChild(o);let c=document.createElement("div");c.className="zm-header-text";let l=document.createElement("h3");if(l.textContent=e.title,c.appendChild(l),e.subtitle){let w=document.createElement("p");w.textContent=e.subtitle,c.appendChild(w)}i.appendChild(c),a.appendChild(i);let h=document.createElement("button");h.className="zm-close",h.setAttribute("aria-label",t.closeChatAriaLabel),oe(h,Ee),h.addEventListener("click",()=>this.onClose()),a.appendChild(h),this.el.appendChild(a),this.messagesEl=document.createElement("div"),this.messagesEl.className="zm-messages",this.messagesEl.setAttribute("role","log"),this.messagesEl.setAttribute("aria-live","polite"),this.el.appendChild(this.messagesEl);let k=document.createElement("div");k.className="zm-input-area",this.inputEl=document.createElement("textarea"),this.inputEl.className="zm-input",this.inputEl.placeholder=t.inputPlaceholder,this.inputEl.rows=1,this.inputEl.addEventListener("input",()=>this.autoGrow()),this.inputEl.addEventListener("keydown",w=>{w.key==="Enter"&&!w.shiftKey&&(w.preventDefault(),this.handleSend())}),k.appendChild(this.inputEl),this.sendBtn=document.createElement("button"),this.sendBtn.className="zm-send",this.sendBtn.setAttribute("aria-label",t.sendMessageAriaLabel),oe(this.sendBtn,vt),this.sendBtn.addEventListener("click",()=>this.handleSend()),k.appendChild(this.sendBtn),this.el.appendChild(k),this.el.addEventListener("keydown",w=>{w.key==="Escape"&&this.onClose()})}autoGrow(){this.inputEl.style.height="auto",this.inputEl.style.height=Math.min(this.inputEl.scrollHeight,120)+"px"}handleSend(){let e=this.inputEl.value.trim();e&&(this.inputEl.value="",this.inputEl.style.height="auto",this.onSend(e))}addMessage(e,t=this.copy){let n=new Le(e,t);return this.messages.push(n),this.messagesEl.appendChild(n.el),e.role==="assistant"?this.scrollMessageToTop(n):this.scrollToBottom(),n}showTyping(){this.typingIndicator||(this.typingIndicator=new Ne,this.messagesEl.appendChild(this.typingIndicator.el),this.scrollToBottom())}hideTyping(){this.typingIndicator&&(this.typingIndicator.el.remove(),this.typingIndicator=null)}showError(e,t){let n=document.createElement("div");if(n.className="zm-error",n.textContent=e,t){let r=document.createElement("button");r.textContent=this.copy.retryLabel,r.addEventListener("click",()=>{n.remove(),t()}),n.appendChild(r)}this.messagesEl.appendChild(n),this.scrollToBottom()}setLoading(e){this.sendBtn.disabled=e,this.inputEl.disabled=e}scrollToBottom(){this.messagesEl.scrollTop=this.messagesEl.scrollHeight}scrollMessageToTop(e){let t=this.getMessageTop(e)-8;this.messagesEl.scrollTop=Math.max(0,t)}scrollConversationPair(e,t){let n=this.messagesEl.clientHeight,r=this.getMessageTop(e)-8,a=this.getMessageBottom(t)+8;if(a-r<=n){this.messagesEl.scrollTop=Math.max(0,a-n);return}this.messagesEl.scrollTop=Math.max(0,r)}getMessageTop(e){let t=this.messagesEl.getBoundingClientRect();return e.el.getBoundingClientRect().top-t.top+this.messagesEl.scrollTop}getMessageBottom(e){return this.getMessageTop(e)+e.el.offsetHeight}open(){this.el.classList.add("open"),this.inputEl.focus()}close(){this.el.classList.remove("open")}mount(e){e.appendChild(this.el)}};var Re=class{constructor(){b(this,"buffer","")}push(e){this.buffer+=e;let t=this.buffer.split(`
`);return this.buffer=t.pop()||"",t.flatMap(n=>this.parseLine(n))}flush(){let e=this.buffer.trim();return this.buffer="",e?this.parseLine(e):[]}parseLine(e){if(!e.trim())return[];let t=e.indexOf(":");if(t===-1)return[];let n=e.substring(0,t),r=e.substring(t+1);if(n==="0")try{let a=JSON.parse(r);return typeof a=="string"?[{kind:"text",text:a}]:[]}catch{return[]}if(n==="h")try{let a=Ue.safeParse(JSON.parse(r));return a.success?[{kind:"source",source:a.data}]:[]}catch{return[]}if(n==="2")try{let a=lt.array().safeParse(JSON.parse(r));return a.success?[{kind:"data",items:a.data}]:[]}catch{return[]}return[]}};var je=class{constructor(e,t){this.serverUrl=e;this.tenantId=t}async sendChat(e){let t=await fetch(`${this.serverUrl}/api/chat`,{method:"POST",headers:{...this.buildHeaders(),"Content-Type":"application/json"},body:JSON.stringify(e)});if((t.headers.get("content-type")||"").includes("application/json")){let r=await t.json(),a=dt.safeParse(r);if(!a.success)throw new Error(`Invalid JSON response: ${t.status}`);return{kind:"json",data:a.data}}if(!t.ok)throw new Error(`Server error: ${t.status}`);return{kind:"stream",response:t}}async submitFeedback(e){let t=ct.parse(e);await fetch(`${this.serverUrl}/api/feedback`,{method:"POST",headers:{...this.buildHeaders(),"Content-Type":"application/json"},body:JSON.stringify(t)})}buildHeaders(){let e={};return this.tenantId&&(e["X-Chattr-Tenant"]=this.tenantId),e}};var Ie=class{constructor(e,t=2){this.key=e;this.version=t}save(e){if(this.key)try{sessionStorage.setItem(this.key,JSON.stringify({v:this.version,messages:e.messages.map(t=>({id:t.id,role:t.role,content:t.content,sources:t.sources,suggestions:t.suggestions,handoffActions:t.handoffActions,feedbackEnabled:t.feedbackEnabled,feedbackQuestion:t.feedbackQuestion,confidence:t.confidence,language:t.language})),welcomed:e.welcomed}))}catch{}}restore(){if(!this.key)return null;try{let e=sessionStorage.getItem(this.key);if(!e)return null;let t=JSON.parse(e);return t.v!==this.version||!Array.isArray(t.messages)?(sessionStorage.removeItem(this.key),null):{messages:t.messages,welcomed:!!t.welcomed}}catch{return null}}clear(){if(this.key)try{sessionStorage.removeItem(this.key)}catch{}}};var $e=class{constructor(){b(this,"recentUserMessages",[]);b(this,"repeatCount",0)}shouldEscalate(e){let t=Ve(e),n=0;for(let r of this.recentUserMessages)this.tokenSimilarity(t,Ve(r))>.7&&n++;return this.recentUserMessages.push(e),this.recentUserMessages.length>5&&this.recentUserMessages.shift(),n>=2?this.repeatCount++:this.repeatCount=0,this.repeatCount>=3}reset(){this.repeatCount=0}tokenSimilarity(e,t){let n=new Set(e.split(/\s+/).filter(Boolean)),r=new Set(t.split(/\s+/).filter(Boolean));if(n.size===0&&r.size===0)return 1;if(n.size===0||r.size===0)return 0;let a=0;for(let i of n)r.has(i)&&a++;return a/(n.size+r.size-a)}};function H(s){return s==="en"?{bubbleAriaLabel:"Toggle chat",closeNudgeAriaLabel:"Close prompt",closeChatAriaLabel:"Close chat",inputPlaceholder:"Type a message...",sendMessageAriaLabel:"Send message",retryLabel:"Retry",nextStepLabel:"Next step",directActionLabel:"Take action",sourcesLabel:"Sources",moreSourcesLabel:e=>`More sources (${e})`,fewerSourcesLabel:"Fewer sources",feedbackPromptLabel:"Was this answer useful?",feedbackThanksLabel:"Thanks for your feedback",feedbackPositiveLabel:"Helpful",feedbackNegativeLabel:"Needs work",feedbackReasons:["Unclear","Answer missing","Wrong link"],errorMessage:"Failed to get response.",defaultWelcomeMessage:"How can I help you?"}:{bubbleAriaLabel:"Chat openen of sluiten",closeNudgeAriaLabel:"Melding sluiten",closeChatAriaLabel:"Chat sluiten",inputPlaceholder:"Typ een bericht...",sendMessageAriaLabel:"Bericht versturen",retryLabel:"Opnieuw proberen",nextStepLabel:"Volgende stap",directActionLabel:"Direct regelen",sourcesLabel:"Bronnen",moreSourcesLabel:e=>`Meer bronnen (${e})`,fewerSourcesLabel:"Minder bronnen",feedbackPromptLabel:"Was dit antwoord nuttig?",feedbackThanksLabel:"Bedankt voor uw feedback",feedbackPositiveLabel:"Handig",feedbackNegativeLabel:"Kan beter",feedbackReasons:["Onduidelijk","Antwoord ontbreekt","Verkeerde link"],errorMessage:"Er ging iets mis bij het ophalen van een antwoord.",defaultWelcomeMessage:"Waarmee kan ik u helpen?"}}function Ct(s,e){if(s==="en"){let n="It seems I'm unable to fully help with this question.";return e?.phone&&(n+=` You can call us at ${e.phone}.`),e?.url&&(n+=` Or visit ${e.url}.`),e?.email&&(n+=` Or email ${e.email}.`),n}let t="Het lijkt erop dat ik u niet volledig kan helpen met deze vraag.";return e?.phone&&(t+=` U kunt ons bellen op ${e.phone}.`),e?.url&&(t+=` Of bezoek ${e.url}.`),e?.email&&(t+=` Of mail naar ${e.email}.`),t}var Pe=class{constructor(e){this.config=e;b(this,"container");b(this,"bubble");b(this,"chatWindow");b(this,"apiClient");b(this,"sessionStore");b(this,"repeatTracker",new $e);b(this,"isOpen",!1);b(this,"hasShownWelcomeMessage",!1);b(this,"messageHistory",[]);b(this,"currentAssistantMsg",null);b(this,"pendingSources",[]);b(this,"pendingSuggestions",[]);b(this,"pendingHandoffActions",[]);b(this,"pendingConfidence","high");let t=Ce(e.theme),n=H(e.preferredLanguage);if(this.apiClient=new je(e.serverUrl,e.tenantId),this.sessionStore=new Ie(e.sessionKey),this.container=new Se(e.theme),this.bubble=new ze(t.position,n,()=>this.toggle()),this.bubble.mount(this.container.shadow),this.chatWindow=new Oe({title:t.title,subtitle:t.subtitle,avatarUrl:t.avatarUrl,position:t.position},n,r=>this.handleSend(r),()=>this.toggle()),this.chatWindow.mount(this.container.shadow),this.restoreSession(),e.bubbleMessage){let r=e.bubbleDelay??5e3;setTimeout(()=>{this.isOpen||this.bubble.showNudge(e.bubbleMessage,()=>this.toggle())},r)}}toggle(){this.isOpen=!this.isOpen,this.bubble.setOpen(this.isOpen),this.isOpen?(this.bubble.hideNudge(),this.chatWindow.open(),this.showWelcomeMessage()):(this.chatWindow.close(),this.bubble.el.focus())}showWelcomeMessage(){if(this.hasShownWelcomeMessage||!this.config.welcomeMessage&&!this.config.starterQuestions?.length)return;let e=this.getCurrentLanguage(),t=H(e),n={id:crypto.randomUUID(),role:"assistant",content:this.config.welcomeMessage||t.defaultWelcomeMessage,language:e},r=this.chatWindow.addMessage(n,t);this.config.starterQuestions?.length&&r.setSuggestions(this.config.starterQuestions.slice(0,3),a=>this.handleSend(a)),this.chatWindow.scrollMessageToTop(r),this.hasShownWelcomeMessage=!0}async handleSend(e){let t={id:crypto.randomUUID(),role:"user",content:e};if(this.messageHistory.push(t),this.chatWindow.addMessage(t,H(this.getCurrentLanguage())),this.repeatTracker.shouldEscalate(e)&&this.config.escalation){let n=this.getCurrentLanguage(),r=this.getHandoffActions(n),a={id:crypto.randomUUID(),role:"assistant",content:Ct(n,this.config.escalation),handoffActions:r,suggestions:this.getStarterSuggestions(e),language:n},i=this.chatWindow.addMessage(a,H(n));r.length&&i.setHandoffActions(r,o=>this.handleHandoffAction(o)),a.suggestions?.length&&i.setSuggestions(a.suggestions,o=>this.handleSend(o)),this.messageHistory.push(a),this.saveSession(),this.repeatTracker.reset();return}this.chatWindow.setLoading(!0),this.chatWindow.showTyping();try{await this.streamResponse()}catch{let n=H(this.getCurrentLanguage());this.chatWindow.hideTyping(),this.chatWindow.setLoading(!1),this.chatWindow.showError(n.errorMessage,()=>this.handleSend(e))}}async streamResponse(){let e=await this.apiClient.sendChat({messages:this.messageHistory.map(({id:a,role:i,content:o})=>({id:a,role:i,content:o})),context:this.config.context});if(e.kind==="json"){this.chatWindow.hideTyping();let a=this.getCurrentLanguage(),i=H(a),o=this.getLastUserQuestion(),c=e.data.suggestions?.length?e.data.suggestions:this.getStarterSuggestions(o),l=e.data.handoffActions?.length?e.data.handoffActions:this.getHandoffActions(a),h={id:crypto.randomUUID(),role:"assistant",content:e.data.message,feedbackEnabled:!0,feedbackQuestion:o,suggestions:c,handoffActions:l,language:a},k=this.chatWindow.addMessage(h,i);k.setFeedback(!0,{question:o,onSubmit:w=>this.submitFeedback(w)}),c.length&&k.setSuggestions(c,w=>this.handleSend(w)),l.length&&k.setHandoffActions(l,w=>this.handleHandoffAction(w)),this.messageHistory.push(h),this.saveSession(),this.chatWindow.setLoading(!1);return}let t=e.response.body?.getReader();if(!t)throw new Error("No response body");this.currentAssistantMsg=null,this.pendingSources=[],this.pendingSuggestions=[],this.pendingHandoffActions=[],this.pendingConfidence="high";let n=new TextDecoder,r=new Re;for(;;){let{done:a,value:i}=await t.read();if(a)break;for(let o of r.push(n.decode(i,{stream:!0})))if(o.kind==="text"){if(!this.currentAssistantMsg){this.chatWindow.hideTyping();let c=this.getCurrentLanguage(),l=H(c),h={id:crypto.randomUUID(),role:"assistant",content:"",language:c};this.currentAssistantMsg=this.chatWindow.addMessage(h,l)}this.currentAssistantMsg.appendContent(o.text),this.chatWindow.scrollToBottom()}else if(o.kind==="source")this.pendingSources.some(c=>c.url===o.source.url)||(this.pendingSources=[...this.pendingSources,o.source]);else if(o.kind==="data")for(let c of o.items)c.type==="suggestions"?this.pendingSuggestions=c.suggestions.slice(0,3):c.type==="handoffActions"?this.pendingHandoffActions=c.actions:c.type==="confidence"&&(this.pendingConfidence=c.confidence)}for(let a of r.flush())a.kind==="text"&&this.currentAssistantMsg&&this.currentAssistantMsg.appendContent(a.text);if(this.currentAssistantMsg){let a=this.getCurrentLanguage(),i=this.getLastUserQuestion(),o=this.pendingSuggestions.length?this.pendingSuggestions:this.getStarterSuggestions(i),c=this.pendingHandoffActions.length?this.pendingHandoffActions:this.getHandoffActions(a);this.currentAssistantMsg.setConfidence(this.pendingConfidence),this.pendingSources.length&&this.currentAssistantMsg.setSources(this.pendingSources),o.length&&this.currentAssistantMsg.setSuggestions(o,l=>this.handleSend(l)),c.length&&this.currentAssistantMsg.setHandoffActions(c,l=>this.handleHandoffAction(l)),this.currentAssistantMsg.setFeedback(!0,{question:i,onSubmit:l=>this.submitFeedback(l)}),this.messageHistory.push({id:this.currentAssistantMsg.data.id,role:"assistant",content:this.currentAssistantMsg.content,confidence:this.pendingConfidence,sources:this.pendingSources,suggestions:o,handoffActions:c,feedbackEnabled:!0,feedbackQuestion:i}),this.saveSession()}this.currentAssistantMsg=null,this.chatWindow.setLoading(!1)}getHandoffActions(e){return mt(this.config.escalation,e)}getStarterSuggestions(e){return(this.config.starterQuestions??[]).filter(t=>t!==e).slice(0,3)}getLastUserQuestion(){for(let e=this.messageHistory.length-1;e>=0;e--)if(this.messageHistory[e].role==="user")return this.messageHistory[e].content}async handleHandoffAction(e){if(e.kind==="share"){let t=this.buildTranscript();if(navigator.share){await navigator.share({text:t});return}await navigator.clipboard.writeText(t);return}e.href&&window.open(e.href,"_blank","noopener,noreferrer")}buildTranscript(){let e=this.getCurrentLanguage(),t=e==="en"?"User":"Gebruiker",n=e==="en"?"Assistant":"Assistent";return this.messageHistory.map(r=>`${r.role==="user"?t:n}: ${r.content}`).join(`

`)}async submitFeedback(e){try{await this.apiClient.submitFeedback({question:e.question||"",answer:e.answer,sentiment:e.sentiment,reason:e.reason,sources:e.sources})}catch{}}saveSession(){this.sessionStore.save({messages:this.messageHistory,welcomed:this.hasShownWelcomeMessage})}restoreSession(){let e=this.sessionStore.restore();if(e){this.hasShownWelcomeMessage=e.welcomed,this.messageHistory=e.messages;for(let t of e.messages){let n=H(t.language??this.config.preferredLanguage),r=this.chatWindow.addMessage(t,n);t.role==="assistant"&&(t.confidence&&r.setConfidence(t.confidence),t.sources?.length&&r.setSources(t.sources),t.suggestions?.length&&r.setSuggestions(t.suggestions,a=>this.handleSend(a)),t.handoffActions?.length&&r.setHandoffActions(t.handoffActions,a=>this.handleHandoffAction(a)),t.feedbackEnabled&&r.setFeedback(!0,{question:t.feedbackQuestion,onSubmit:a=>this.submitFeedback(a)}))}}}getCurrentLanguage(){let e=this.messageHistory.filter(t=>t.role==="user").slice(-3).map(t=>t.content);return e.length===0?this.config.preferredLanguage:Be(e)}destroy(){this.sessionStore.clear(),this.container.destroy()}};var St=document.currentScript;function Vs(){if(St?.dataset.server)return St;let s=document.querySelector("script[src*='widget.js'][data-server]");return s||document.querySelector("script[data-server]")}async function Tt(){let s=Vs();if(!s){console.error("[Chattr] Could not find script element with data-server attribute");return}let e=Fs(s),t=await qs(e);new Pe(t)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{Tt()}):Tt();function Fs(s){let e=s.dataset.server;if(!e)throw new Error("[Chattr] data-server attribute is required");let t=s.dataset.tenant;return{serverUrl:e.replace(/\/$/,""),tenantId:t,theme:{primaryColor:s.dataset.themePrimary,textColor:s.dataset.themeText,backgroundColor:s.dataset.themeBg,position:s.dataset.themePosition,title:s.dataset.themeTitle,subtitle:s.dataset.themeSubtitle,avatarUrl:s.dataset.themeAvatar},context:s.dataset.context,bubbleMessage:s.dataset.bubbleMessage,bubbleDelay:Xs(s.dataset.bubbleDelay),welcomeMessage:s.dataset.welcomeMessage,starterQuestions:Js(s.dataset.starterQuestions),escalation:Gs(s),sessionKey:s.dataset.sessionKey,preferredLanguage:en(s.dataset.language,s.dataset.welcomeMessage)}}async function qs(s){let e=await Qs(s.serverUrl,s.tenantId);return{serverUrl:s.serverUrl,tenantId:s.tenantId,theme:Ks(e?.widget.theme,s.theme),context:s.context,bubbleMessage:s.bubbleMessage??e?.widget.bubbleMessage,bubbleDelay:s.bubbleDelay??e?.widget.bubbleDelay,welcomeMessage:s.welcomeMessage??e?.widget.welcomeMessage,starterQuestions:s.starterQuestions??e?.widget.starterQuestions,escalation:Ys(e?.widget.escalation,s.escalation),sessionKey:s.sessionKey??(s.tenantId?`chattr:${s.tenantId}`:void 0)??(e?`chattr:${e.tenantId}`:void 0),preferredLanguage:s.preferredLanguage,tenantBootstrap:e}}async function Qs(s,e){try{let t={};e&&(t["X-Chattr-Tenant"]=e);let n=await fetch(`${s}/api/bootstrap`,{headers:t});if(!n.ok)return null;let r=pt.safeParse(await n.json());return r.success?r.data:null}catch{return null}}function Js(s){if(!s)return;try{let t=JSON.parse(s);if(Array.isArray(t)&&t.every(n=>typeof n=="string"))return t}catch{}let e=s.split("||").map(t=>t.trim()).filter(Boolean);return e.length>0?e:void 0}function Gs(s){let e=s.dataset.escalationPhone,t=s.dataset.escalationUrl,n=s.dataset.escalationEmail;if(!(!e&&!t&&!n))return{phone:e,url:t,email:n}}function Ys(s,e){if(!(!s&&!e))return{...s,...Et(e)}}function Ks(s,e){if(!(!s&&!e))return{...s,...Et(e)}}function Et(s){if(!s)return{};let e={};for(let[t,n]of Object.entries(s))n!==void 0&&(e[t]=n);return e}function Xs(s){if(!s)return;let e=Number(s);return Number.isFinite(e)?e:void 0}function en(s,e){return s==="nl"||s==="en"?s:e?ft(e):"en"}})();

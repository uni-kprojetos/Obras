(()=>{var t=window.__app.T,Tt=t.ACESFilmicToneMapping,Ce=t.AddEquation,Uo=t.AddOperation,No=t.AdditiveAnimationBlendMode,Ct=t.AdditiveBlending,yt=t.AgXToneMapping,Io=t.AlphaFormat,zo=t.AlwaysCompare,Oo=t.AlwaysDepth,Vo=t.AlwaysStencilFunc,Ho=t.AmbientLight,ko=t.AnimationAction,Wo=t.AnimationClip,qo=t.AnimationLoader,jo=t.AnimationMixer,Xo=t.AnimationObjectGroup,Ko=t.AnimationUtils,Qo=t.ArcCurve,Zo=t.ArrayCamera,Yo=t.ArrowHelper,$o=t.AttachedBindMode,Jo=t.Audio,er=t.AudioAnalyser,tr=t.AudioContext,or=t.AudioListener,rr=t.AudioLoader,ir=t.AxesHelper,bt=t.BackSide,ar=t.BasicDepthPacking,nr=t.BasicShadowMap,sr=t.BatchedMesh,lr=t.Bone,cr=t.BooleanKeyframeTrack,ur=t.Box2,pr=t.Box3,fr=t.Box3Helper,hr=t.BoxGeometry,dr=t.BoxHelper,ye=t.BufferAttribute,ae=t.BufferGeometry,mr=t.BufferGeometryLoader,gr=t.ByteType,xr=t.Cache,vr=t.Camera,Mr=t.CameraHelper,At=t.CanvasTexture,Sr=t.CapsuleGeometry,Tr=t.CatmullRomCurve3,Et=t.CineonToneMapping,_t=t.CircleGeometry,Cr=t.ClampToEdgeWrapping,Rt=t.Clock,N=t.Color,yr=t.ColorKeyframeTrack,Pt=t.ColorManagement,br=t.CompressedArrayTexture,Ar=t.CompressedCubeTexture,Er=t.CompressedTexture,_r=t.CompressedTextureLoader,Le=t.ConeGeometry,Rr=t.ConstantAlphaFactor,Pr=t.ConstantColorFactor,wr=t.Controls,Dr=t.CubeCamera,Br=t.CubeReflectionMapping,Fr=t.CubeRefractionMapping,Gr=t.CubeTexture,Lr=t.CubeTextureLoader,Ur=t.CubeUVReflectionMapping,Nr=t.CubicBezierCurve,Ir=t.CubicBezierCurve3,zr=t.CubicInterpolant,Or=t.CullFaceBack,Vr=t.CullFaceFront,Hr=t.CullFaceFrontBack,kr=t.CullFaceNone,Wr=t.Curve,qr=t.CurvePath,wt=t.CustomBlending,jr=t.CustomToneMapping,Dt=t.CylinderGeometry,Xr=t.Cylindrical,Kr=t.Data3DTexture,Qr=t.DataArrayTexture,Ue=t.DataTexture,Zr=t.DataTextureLoader,Yr=t.DataUtils,$r=t.DecrementStencilOp,Jr=t.DecrementWrapStencilOp,ei=t.DefaultLoadingManager,ti=t.DepthFormat,Bt=t.DepthStencilFormat,Ft=t.DepthTexture,oi=t.DetachedBindMode,ri=t.DirectionalLight,ii=t.DirectionalLightHelper,ai=t.DiscreteInterpolant,ni=t.DodecahedronGeometry,ct=t.DoubleSide,ut=t.DstAlphaFactor,pt=t.DstColorFactor,si=t.DynamicCopyUsage,li=t.DynamicDrawUsage,ci=t.DynamicReadUsage,ui=t.EdgesGeometry,pi=t.EllipseCurve,fi=t.EqualCompare,hi=t.EqualDepth,di=t.EqualStencilFunc,mi=t.EquirectangularReflectionMapping,gi=t.EquirectangularRefractionMapping,xi=t.Euler,vi=t.EventDispatcher,Mi=t.ExtrudeGeometry,Si=t.FileLoader,Ti=t.Float16BufferAttribute,J=t.Float32BufferAttribute,Ci=t.FloatType,yi=t.Fog,bi=t.FogExp2,Ai=t.FramebufferTexture,Ei=t.FrontSide,_i=t.Frustum,Ri=t.GLBufferAttribute,Pi=t.GLSL1,wi=t.GLSL3,Di=t.GreaterCompare,Bi=t.GreaterDepth,Fi=t.GreaterEqualCompare,Gi=t.GreaterEqualDepth,Li=t.GreaterEqualStencilFunc,Ui=t.GreaterStencilFunc,Ni=t.GridHelper,Ii=t.Group,z=t.HalfFloatType,zi=t.HemisphereLight,Oi=t.HemisphereLightHelper,be=t.IcosahedronGeometry,Vi=t.ImageBitmapLoader,Hi=t.ImageLoader,ki=t.ImageUtils,Wi=t.IncrementStencilOp,qi=t.IncrementWrapStencilOp,fo=t.InstancedBufferAttribute,ji=t.InstancedBufferGeometry,Xi=t.InstancedInterleavedBuffer,Ki=t.InstancedMesh,Qi=t.Int16BufferAttribute,Zi=t.Int32BufferAttribute,Yi=t.Int8BufferAttribute,$i=t.IntType,ho=t.InterleavedBuffer,mo=t.InterleavedBufferAttribute,Ji=t.Interpolant,ea=t.InterpolateDiscrete,ta=t.InterpolateLinear,oa=t.InterpolateSmooth,ra=t.InvertStencilOp,ia=t.KeepStencilOp,aa=t.KeyframeTrack,na=t.LOD,sa=t.LatheGeometry,la=t.Layers,ca=t.LessCompare,ua=t.LessDepth,pa=t.LessEqualCompare,fa=t.LessEqualDepth,ha=t.LessEqualStencilFunc,da=t.LessStencilFunc,ma=t.Light,ga=t.LightProbe,xa=t.Line,va=t.Line3,Ma=t.LineBasicMaterial,Sa=t.LineCurve,Ta=t.LineCurve3,Ca=t.LineDashedMaterial,ya=t.LineLoop,ba=t.LineSegments,Aa=t.LinearFilter,Ea=t.LinearInterpolant,_a=t.LinearMipMapLinearFilter,Ra=t.LinearMipMapNearestFilter,Pa=t.LinearMipmapLinearFilter,wa=t.LinearMipmapNearestFilter,Da=t.LinearSRGBColorSpace,Gt=t.LinearToneMapping,Ba=t.LinearTransfer,Fa=t.Loader,Ga=t.LoaderUtils,La=t.LoadingManager,Ua=t.LoopOnce,Na=t.LoopPingPong,Ia=t.LoopRepeat,za=t.LuminanceAlphaFormat,Oa=t.LuminanceFormat,Va=t.MOUSE,Ha=t.Material,ka=t.MaterialLoader,Lt=t.MathUtils,Wa=t.Matrix2,qa=t.Matrix3,ne=t.Matrix4,ja=t.MaxEquation,se=t.Mesh,Ne=t.MeshBasicMaterial,Ut=t.MeshDepthMaterial,Xa=t.MeshDistanceMaterial,Ka=t.MeshLambertMaterial,Qa=t.MeshMatcapMaterial,Nt=t.MeshNormalMaterial,Za=t.MeshPhongMaterial,Ya=t.MeshPhysicalMaterial,It=t.MeshStandardMaterial,$a=t.MeshToonMaterial,Ja=t.MinEquation,en=t.MirroredRepeatWrapping,tn=t.MixOperation,on=t.MultiplyBlending,rn=t.MultiplyOperation,ft=t.NearestFilter,an=t.NearestMipMapLinearFilter,nn=t.NearestMipMapNearestFilter,sn=t.NearestMipmapLinearFilter,ln=t.NearestMipmapNearestFilter,Ie=t.NeutralToneMapping,cn=t.NeverCompare,un=t.NeverDepth,pn=t.NeverStencilFunc,O=t.NoBlending,fn=t.NoColorSpace,hn=t.NoToneMapping,dn=t.NormalAnimationBlendMode,mn=t.NormalBlending,gn=t.NotEqualCompare,xn=t.NotEqualDepth,vn=t.NotEqualStencilFunc,Mn=t.NumberKeyframeTrack,Sn=t.Object3D,Tn=t.ObjectLoader,Cn=t.ObjectSpaceNormalMap,yn=t.OctahedronGeometry,bn=t.OneFactor,An=t.OneMinusConstantAlphaFactor,En=t.OneMinusConstantColorFactor,_n=t.OneMinusDstAlphaFactor,Rn=t.OneMinusDstColorFactor,Pn=t.OneMinusSrcAlphaFactor,wn=t.OneMinusSrcColorFactor,zt=t.OrthographicCamera,Dn=t.PCFShadowMap,Ot=t.PCFSoftShadowMap,Vt=t.PMREMGenerator,Bn=t.Path,Fn=t.PerspectiveCamera,Gn=t.Plane,Ln=t.PlaneGeometry,Un=t.PlaneHelper,Nn=t.PointLight,In=t.PointLightHelper,zn=t.Points,On=t.PointsMaterial,Vn=t.PolarGridHelper,Hn=t.PolyhedronGeometry,kn=t.PositionalAudio,Wn=t.PropertyBinding,qn=t.PropertyMixer,jn=t.QuadraticBezierCurve,Xn=t.QuadraticBezierCurve3,Kn=t.Quaternion,Qn=t.QuaternionKeyframeTrack,Zn=t.QuaternionLinearInterpolant,Yn=t.RED_GREEN_RGTC2_Format,$n=t.RED_RGTC1_Format,Jn=t.REVISION,Ht=t.RGBADepthPacking,kt=t.RGBAFormat,es=t.RGBAIntegerFormat,ts=t.RGBA_ASTC_10x10_Format,os=t.RGBA_ASTC_10x5_Format,rs=t.RGBA_ASTC_10x6_Format,is=t.RGBA_ASTC_10x8_Format,as=t.RGBA_ASTC_12x10_Format,ns=t.RGBA_ASTC_12x12_Format,ss=t.RGBA_ASTC_4x4_Format,ls=t.RGBA_ASTC_5x4_Format,cs=t.RGBA_ASTC_5x5_Format,us=t.RGBA_ASTC_6x5_Format,ps=t.RGBA_ASTC_6x6_Format,fs=t.RGBA_ASTC_8x5_Format,hs=t.RGBA_ASTC_8x6_Format,ds=t.RGBA_ASTC_8x8_Format,ms=t.RGBA_BPTC_Format,gs=t.RGBA_ETC2_EAC_Format,xs=t.RGBA_PVRTC_2BPPV1_Format,vs=t.RGBA_PVRTC_4BPPV1_Format,Ms=t.RGBA_S3TC_DXT1_Format,Ss=t.RGBA_S3TC_DXT3_Format,Ts=t.RGBA_S3TC_DXT5_Format,Cs=t.RGBDepthPacking,ys=t.RGBFormat,bs=t.RGBIntegerFormat,As=t.RGB_BPTC_SIGNED_Format,Es=t.RGB_BPTC_UNSIGNED_Format,_s=t.RGB_ETC1_Format,Rs=t.RGB_ETC2_Format,Ps=t.RGB_PVRTC_2BPPV1_Format,ws=t.RGB_PVRTC_4BPPV1_Format,Ds=t.RGB_S3TC_DXT1_Format,Bs=t.RGDepthPacking,Fs=t.RGFormat,Gs=t.RGIntegerFormat,Wt=t.RawShaderMaterial,Ls=t.Ray,Us=t.Raycaster,Ns=t.RectAreaLight,Is=t.RedFormat,zs=t.RedIntegerFormat,qt=t.ReinhardToneMapping,Os=t.RenderTarget,le=t.RepeatWrapping,Vs=t.ReplaceStencilOp,Hs=t.ReverseSubtractEquation,ks=t.RingGeometry,Ws=t.SIGNED_RED_GREEN_RGTC2_Format,qs=t.SIGNED_RED_RGTC1_Format,jt=t.SRGBColorSpace,Xt=t.SRGBTransfer,Kt=t.Scene,js=t.ShaderChunk,Xs=t.ShaderLib,G=t.ShaderMaterial,Ks=t.ShadowMaterial,Qs=t.Shape,Zs=t.ShapeGeometry,Ys=t.ShapePath,$s=t.ShapeUtils,Js=t.ShortType,el=t.Skeleton,tl=t.SkeletonHelper,ol=t.SkinnedMesh,rl=t.Source,il=t.Sphere,ht=t.SphereGeometry,al=t.Spherical,nl=t.SphericalHarmonics3,sl=t.SplineCurve,ll=t.SpotLight,cl=t.SpotLightHelper,ul=t.Sprite,pl=t.SpriteMaterial,fl=t.SrcAlphaFactor,hl=t.SrcAlphaSaturateFactor,dl=t.SrcColorFactor,ml=t.StaticCopyUsage,gl=t.StaticDrawUsage,xl=t.StaticReadUsage,vl=t.StereoCamera,Ml=t.StreamCopyUsage,Sl=t.StreamDrawUsage,Tl=t.StreamReadUsage,Cl=t.StringKeyframeTrack,yl=t.SubtractEquation,bl=t.SubtractiveBlending,Al=t.TOUCH,El=t.TangentSpaceNormalMap,_l=t.TetrahedronGeometry,Rl=t.Texture,Pl=t.TextureLoader,wl=t.TextureUtils,Dl=t.TorusGeometry,Bl=t.TorusKnotGeometry,Fl=t.Triangle,go=t.TriangleFanDrawMode,xo=t.TriangleStripDrawMode,vo=t.TrianglesDrawMode,Gl=t.TubeGeometry,Ll=t.UVMapping,Ul=t.Uint16BufferAttribute,Nl=t.Uint32BufferAttribute,Il=t.Uint8BufferAttribute,zl=t.Uint8ClampedBufferAttribute,Ol=t.Uniform,Vl=t.UniformsGroup,Hl=t.UniformsLib,I=t.UniformsUtils,Qt=t.UnsignedByteType,Zt=t.UnsignedInt248Type,kl=t.UnsignedInt5999Type,Wl=t.UnsignedIntType,ql=t.UnsignedShort4444Type,jl=t.UnsignedShort5551Type,Xl=t.UnsignedShortType,Kl=t.VSMShadowMap,D=t.Vector2,B=t.Vector3,Ql=t.Vector4,Zl=t.VectorKeyframeTrack,Yl=t.VideoTexture,$l=t.WebGL3DRenderTarget,Jl=t.WebGLArrayRenderTarget,ec=t.WebGLCoordinateSystem,tc=t.WebGLCubeRenderTarget,oc=t.WebGLMultipleRenderTargets,V=t.WebGLRenderTarget,rc=t.WebGLRenderer,ic=t.WebGLUtils,ac=t.WebGPUCoordinateSystem,nc=t.WireframeGeometry,sc=t.WrapAroundEnding,lc=t.ZeroCurvatureEnding,Ae=t.ZeroFactor,cc=t.ZeroSlopeEnding,uc=t.ZeroStencilOp,pc=t.createCanvasElement;var ee={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var U=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},So=new zt(-1,1,1,-1,0,1),dt=class extends ae{constructor(){super(),this.setAttribute("position",new J([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new J([0,2,0,0,2,0],2))}},To=new dt,q=class{constructor(e){this._mesh=new se(To,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,So)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ce=class extends U{constructor(e,o){super(),this.textureID=o!==void 0?o:"tDiffuse",e instanceof G?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=I.clone(e.uniforms),this.material=new G({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new q(this.material)}render(e,o,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ee=class extends U{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,r){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,s;this.inverse?(n=0,s=1):(n=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},ze=class extends U{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Oe=class{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){let r=e.getSize(new D);this._width=r.width,this._height=r.height,o=new V(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:z}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ce(ee),this.copyPass.material.blending=O,this.clock=new Rt}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let o=this.renderer.getRenderTarget(),r=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),n.needsSwap){if(r){let s=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Ee!==void 0&&(n instanceof Ee?r=!0:n instanceof ze&&(r=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){let o=this.renderer.getSize(new D);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ve=class extends U{constructor(e,o,r=null,i=null,a=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new N}render(e,o,r){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var _e={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new D},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ne},cameraProjectionMatrixInverse:{value:new ne},cameraWorldMatrix:{value:new ne},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new B(-1,-1,-1)},sceneBoxMax:{value:new B(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Re={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},He={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Yt(l=5){let e=Math.floor(l)%2===0?Math.floor(l)+1:Math.floor(l),o=Co(e),r=o.length,i=new Uint8Array(r*4);for(let n=0;n<r;++n){let s=o[n],c=2*Math.PI*s/r,u=new B(Math.cos(c),Math.sin(c),0).normalize();i[n*4]=(u.x*.5+.5)*255,i[n*4+1]=(u.y*.5+.5)*255,i[n*4+2]=127,i[n*4+3]=255}let a=new Ue(i,e,e);return a.wrapS=le,a.wrapT=le,a.needsUpdate=!0,a}function Co(l){let e=Math.floor(l)%2===0?Math.floor(l)+1:Math.floor(l),o=e*e,r=Array(o).fill(0),i=Math.floor(e/2),a=e-1;for(let n=1;n<=o;){if(i===-1&&a===e?(a=e-2,i=0):(a===e&&(a=0),i<0&&(i=e-1)),r[i*e+a]!==0){a-=2,i++;continue}else r[i*e+a]=n++;a++,i--}return r}var Pe={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:mt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new D},cameraProjectionMatrixInverse:{value:new ne},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function mt(l,e,o){let r=yo(l,e,o),i="vec3[SAMPLES](";for(let a=0;a<l;a++){let n=r[a];i+=`vec3(${n.x}, ${n.y}, ${n.z})${a<l-1?",":")"}`}return i}function yo(l,e,o){let r=[];for(let i=0;i<l;i++){let a=2*Math.PI*e*i/l,n=Math.pow(i/(l-1),o);r.push(new B(Math.cos(a),Math.sin(a),n))}return r}var ke=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let o=0;o<256;o++)this.p[o]=Math.floor(e.random()*256);this.perm=[];for(let o=0;o<512;o++)this.perm[o]=this.p[o&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,o,r){return e[0]*o+e[1]*r}dot3(e,o,r,i){return e[0]*o+e[1]*r+e[2]*i}dot4(e,o,r,i,a){return e[0]*o+e[1]*r+e[2]*i+e[3]*a}noise(e,o){let r,i,a,n=.5*(Math.sqrt(3)-1),s=(e+o)*n,c=Math.floor(e+s),u=Math.floor(o+s),p=(3-Math.sqrt(3))/6,f=(c+u)*p,d=c-f,h=u-f,g=e-d,M=o-h,S,C;g>M?(S=1,C=0):(S=0,C=1);let T=g-S+p,x=M-C+p,y=g-1+2*p,_=M-1+2*p,R=c&255,P=u&255,v=this.perm[R+this.perm[P]]%12,m=this.perm[R+S+this.perm[P+C]]%12,b=this.perm[R+1+this.perm[P+1]]%12,E=.5-g*g-M*M;E<0?r=0:(E*=E,r=E*E*this.dot(this.grad3[v],g,M));let A=.5-T*T-x*x;A<0?i=0:(A*=A,i=A*A*this.dot(this.grad3[m],T,x));let L=.5-y*y-_*_;return L<0?a=0:(L*=L,a=L*L*this.dot(this.grad3[b],y,_)),70*(r+i+a)}noise3d(e,o,r){let i,a,n,s,u=(e+o+r)*.3333333333333333,p=Math.floor(e+u),f=Math.floor(o+u),d=Math.floor(r+u),h=1/6,g=(p+f+d)*h,M=p-g,S=f-g,C=d-g,T=e-M,x=o-S,y=r-C,_,R,P,v,m,b;T>=x?x>=y?(_=1,R=0,P=0,v=1,m=1,b=0):T>=y?(_=1,R=0,P=0,v=1,m=0,b=1):(_=0,R=0,P=1,v=1,m=0,b=1):x<y?(_=0,R=0,P=1,v=0,m=1,b=1):T<y?(_=0,R=1,P=0,v=0,m=1,b=1):(_=0,R=1,P=0,v=1,m=1,b=0);let E=T-_+h,A=x-R+h,L=y-P+h,H=T-v+2*h,k=x-m+2*h,F=y-b+2*h,X=T-1+3*h,K=x-1+3*h,w=y-1+3*h,W=p&255,te=f&255,oe=d&255,De=this.perm[W+this.perm[te+this.perm[oe]]]%12,Be=this.perm[W+_+this.perm[te+R+this.perm[oe+P]]]%12,Fe=this.perm[W+v+this.perm[te+m+this.perm[oe+b]]]%12,Ge=this.perm[W+1+this.perm[te+1+this.perm[oe+1]]]%12,Q=.6-T*T-x*x-y*y;Q<0?i=0:(Q*=Q,i=Q*Q*this.dot3(this.grad3[De],T,x,y));let Z=.6-E*E-A*A-L*L;Z<0?a=0:(Z*=Z,a=Z*Z*this.dot3(this.grad3[Be],E,A,L));let Y=.6-H*H-k*k-F*F;Y<0?n=0:(Y*=Y,n=Y*Y*this.dot3(this.grad3[Fe],H,k,F));let $=.6-X*X-K*K-w*w;return $<0?s=0:($*=$,s=$*$*this.dot3(this.grad3[Ge],X,K,w)),32*(i+a+n+s)}noise4d(e,o,r,i){let a=this.grad4,n=this.simplex,s=this.perm,c=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20,p,f,d,h,g,M=(e+o+r+i)*c,S=Math.floor(e+M),C=Math.floor(o+M),T=Math.floor(r+M),x=Math.floor(i+M),y=(S+C+T+x)*u,_=S-y,R=C-y,P=T-y,v=x-y,m=e-_,b=o-R,E=r-P,A=i-v,L=m>b?32:0,H=m>E?16:0,k=b>E?8:0,F=m>A?4:0,X=b>A?2:0,K=E>A?1:0,w=L+H+k+F+X+K,W=n[w][0]>=3?1:0,te=n[w][1]>=3?1:0,oe=n[w][2]>=3?1:0,De=n[w][3]>=3?1:0,Be=n[w][0]>=2?1:0,Fe=n[w][1]>=2?1:0,Ge=n[w][2]>=2?1:0,Q=n[w][3]>=2?1:0,Z=n[w][0]>=1?1:0,Y=n[w][1]>=1?1:0,$=n[w][2]>=1?1:0,St=n[w][3]>=1?1:0,Xe=m-W+u,Ke=b-te+u,Qe=E-oe+u,Ze=A-De+u,Ye=m-Be+2*u,$e=b-Fe+2*u,Je=E-Ge+2*u,et=A-Q+2*u,tt=m-Z+3*u,ot=b-Y+3*u,rt=E-$+3*u,it=A-St+3*u,at=m-1+4*u,nt=b-1+4*u,st=E-1+4*u,lt=A-1+4*u,he=S&255,de=C&255,me=T&255,ge=x&255,so=s[he+s[de+s[me+s[ge]]]]%32,lo=s[he+W+s[de+te+s[me+oe+s[ge+De]]]]%32,co=s[he+Be+s[de+Fe+s[me+Ge+s[ge+Q]]]]%32,uo=s[he+Z+s[de+Y+s[me+$+s[ge+St]]]]%32,po=s[he+1+s[de+1+s[me+1+s[ge+1]]]]%32,xe=.6-m*m-b*b-E*E-A*A;xe<0?p=0:(xe*=xe,p=xe*xe*this.dot4(a[so],m,b,E,A));let ve=.6-Xe*Xe-Ke*Ke-Qe*Qe-Ze*Ze;ve<0?f=0:(ve*=ve,f=ve*ve*this.dot4(a[lo],Xe,Ke,Qe,Ze));let Me=.6-Ye*Ye-$e*$e-Je*Je-et*et;Me<0?d=0:(Me*=Me,d=Me*Me*this.dot4(a[co],Ye,$e,Je,et));let Se=.6-tt*tt-ot*ot-rt*rt-it*it;Se<0?h=0:(Se*=Se,h=Se*Se*this.dot4(a[uo],tt,ot,rt,it));let Te=.6-at*at-nt*nt-st*st-lt*lt;return Te<0?g=0:(Te*=Te,g=Te*Te*this.dot4(a[po],at,nt,st,lt)),27*(p+f+d+h+g)}};var we=class l extends U{constructor(e,o,r,i,a,n,s){super(),this.width=r!==void 0?r:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=o,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Yt(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new V(this.width,this.height,{type:z}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new G({defines:Object.assign({},_e.defines),uniforms:I.clone(_e.uniforms),vertexShader:_e.vertexShader,fragmentShader:_e.fragmentShader,blending:O,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Nt,this.normalMaterial.blending=O,this.pdMaterial=new G({defines:Object.assign({},Pe.defines),uniforms:I.clone(Pe.uniforms),vertexShader:Pe.vertexShader,fragmentShader:Pe.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new G({defines:Object.assign({},Re.defines),uniforms:I.clone(Re.uniforms),vertexShader:Re.vertexShader,fragmentShader:Re.fragmentShader,blending:O}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new G({uniforms:I.clone(ee.uniforms),vertexShader:ee.vertexShader,fragmentShader:ee.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:pt,blendDst:Ae,blendEquation:Ce,blendSrcAlpha:ut,blendDstAlpha:Ae,blendEquationAlpha:Ce}),this.blendMaterial=new G({uniforms:I.clone(He.uniforms),vertexShader:He.vertexShader,fragmentShader:He.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:wt,blendSrc:pt,blendDst:Ae,blendEquation:Ce,blendSrcAlpha:ut,blendDstAlpha:Ae,blendEquationAlpha:Ce}),this.fsQuad=new q(null),this.originalClearColor=new N,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),n!==void 0&&this.updateGtaoMaterial(n),s!==void 0&&this.updatePdMaterial(s)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,o){e!==void 0?(this.depthTexture=e,this.normalTexture=o,this._renderGBuffer=!1):(this.depthTexture=new Ft,this.depthTexture.format=Bt,this.depthTexture.type=Zt,this.normalRenderTarget=new V(this.width,this.height,{minFilter:ft,magFilter:ft,type:z,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let r=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=r,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=r,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let o=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,o=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,o=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,o=!0),o&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=mt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,o,r){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case l.OUTPUT.Off:break;case l.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:o);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,o,r,i,a){e.getClearColor(this.originalClearColor);let n=e.getClearAlpha(),s=e.autoClear;e.setRenderTarget(r),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(a||0),e.clear()),this.fsQuad.material=o,this.fsQuad.render(e),e.autoClear=s,e.setClearColor(this.originalClearColor),e.setClearAlpha(n)}renderOverride(e,o,r,i,a){e.getClearColor(this.originalClearColor);let n=e.getClearAlpha(),s=e.autoClear;e.setRenderTarget(r),e.autoClear=!1,i=o.clearColor||i,a=o.clearAlpha||a,i!=null&&(e.setClearColor(i),e.setClearAlpha(a||0),e.clear()),this.scene.overrideMaterial=o,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=s,e.setClearColor(this.originalClearColor),e.setClearAlpha(n)}setSize(e,o){this.width=e,this.height=o,this.gtaoRenderTarget.setSize(e,o),this.normalRenderTarget.setSize(e,o),this.pdRenderTarget.setSize(e,o),this.gtaoMaterial.uniforms.resolution.value.set(e,o),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,o),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,o=this._visibilityCache;e.traverse(function(r){o.set(r,r.visible),(r.isPoints||r.isLine)&&(r.visible=!1)})}restoreVisibility(){let e=this.scene,o=this._visibilityCache;e.traverse(function(r){let i=o.get(r);r.visible=i}),o.clear()}generateNoise(e=64){let o=new ke,r=e*e*4,i=new Uint8Array(r);for(let n=0;n<e;n++)for(let s=0;s<e;s++){let c=n,u=s;i[(n*e+s)*4]=(o.noise(c,u)*.5+.5)*255,i[(n*e+s)*4+1]=(o.noise(c+e,u)*.5+.5)*255,i[(n*e+s)*4+2]=(o.noise(c,u+e)*.5+.5)*255,i[(n*e+s)*4+3]=(o.noise(c+e,u+e)*.5+.5)*255}let a=new Ue(i,e,e,kt,Qt);return a.wrapS=le,a.wrapT=le,a.needsUpdate=!0,a}};we.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var $t={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var We=class extends U{constructor(){super();let e=$t;this.uniforms=I.clone(e.uniforms),this.material=new Wt({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new q(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Pt.getTransfer(this._outputColorSpace)===Xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Et?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ie&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function qe(l,e=!1){let o=l[0].index!==null,r=new Set(Object.keys(l[0].attributes)),i=new Set(Object.keys(l[0].morphAttributes)),a={},n={},s=l[0].morphTargetsRelative,c=new ae,u=0;for(let p=0;p<l.length;++p){let f=l[p],d=0;if(o!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(f.attributes[h]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;n[h]===void 0&&(n[h]=[]),n[h].push(f.morphAttributes[h])}if(e){let h;if(o)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,h,p),u+=h}}if(o){let p=0,f=[];for(let d=0;d<l.length;++d){let h=l[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+p);p+=l[d].attributes.position.count}c.setIndex(f)}for(let p in a){let f=Jt(a[p]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,f)}for(let p in n){let f=n[p][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let d=0;d<f;++d){let h=[];for(let M=0;M<n[p].length;++M)h.push(n[p][M][d]);let g=Jt(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(g)}}return c}function Jt(l){let e,o,r,i=-1,a=0;for(let u=0;u<l.length;++u){let p=l[u];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=p.itemSize),o!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=p.normalized),r!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=p.gpuType),i!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=p.count*o}let n=new e(a),s=new ye(n,o,r),c=0;for(let u=0;u<l.length;++u){let p=l[u];if(p.isInterleavedBufferAttribute){let f=c/o;for(let d=0,h=p.count;d<h;d++)for(let g=0;g<o;g++){let M=p.getComponent(d,g);s.setComponent(d+f,g,M)}}else n.set(p.array,c);c+=p.count*o}return i!==void 0&&(s.gpuType=i),s}var eo={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ue=class l extends U{constructor(e,o,r,i){super(),this.strength=o!==void 0?o:1,this.radius=r,this.threshold=i,this.resolution=e!==void 0?new D(e.x,e.y):new D(256,256),this.clearColor=new N(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new V(a,n,{type:z}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new V(a,n,{type:z});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new V(a,n,{type:z});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),a=Math.round(a/2),n=Math.round(n/2)}let s=eo;this.highPassUniforms=I.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new G({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new D(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let p=ee;this.copyUniforms=I.clone(p.uniforms),this.blendMaterial=new G({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:Ct,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new N,this.oldClearAlpha=1,this.basic=new Ne,this.fsQuad=new q(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,o){let r=Math.round(e/2),i=Math.round(o/2);this.renderTargetBright.setSize(r,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(r,i),this.renderTargetsVertical[a].setSize(r,i),this.separableBlurMaterials[a].uniforms.invSize.value=new D(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(e,o,r,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let s=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[c].uniforms.direction.value=l.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=l.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),s=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){let o=[];for(let r=0;r<e;r++)o.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new G({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new D(.5,.5)},direction:{value:new D(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new G({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ue.BlurDirectionX=new D(1,0);ue.BlurDirectionY=new D(0,1);var fe=new URLSearchParams(location.search),ao=fe.has("simples"),j=!!(window.__realismCfg||{}).v2||fe.has("v2"),xt=matchMedia("(max-width: 760px)").matches||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),gt=(fe.has("hq")||!xt)&&!fe.has("noao"),re=()=>{};if(!ao){let l=document.createElement("style");l.textContent="html.real-wait #loading{display:grid!important}",document.head.appendChild(l),document.documentElement.classList.add("real-wait");let e=setTimeout(()=>re(),3e4);re=()=>{clearTimeout(e),document.documentElement.classList.remove("real-wait"),re=()=>{}},addEventListener("error",()=>re())}function bo(){return new Promise(l=>{let e=()=>window.__ready&&window.__app?l():setTimeout(e,150);e()})}var no=`
varying vec3 vWPos; varying float vStage; varying float vKeep;
float rh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rh2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rh(i), rh(i + vec3(1,0,0)), f.x), mix(rh(i + vec3(0,1,0)), rh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(rh(i + vec3(0,0,1)), rh(i + vec3(1,0,1)), f.x), mix(rh(i + vec3(0,1,1)), rh(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int k = 0; k < 4; k++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function Ao(){let l=window.__realismCfg||{};if(l.remapFacade===!1)return"";let e=n=>`vec3(${n.map(s=>s.toFixed(4)).join(",")})`,o=l.facade||[.22,.205,.19],r=l.facadeMaxL??.2,i=l.roofA||[.1,.104,.112],a=l.roofB||[.19,.192,.205];return(j?`#define CONCRETE
`:"")+(l.whiteToFacade?`#define WHITE_TO_FACADE
`:"")+(l.grass?`#define GRASS_K ${e(l.grass)}
`:"")+`#define REMAP_FACADE
#define FACADE_C ${e(o)}
#define FACADE_L ${r.toFixed(4)}
#define ROOF_A ${e(i)}
#define ROOF_B ${e(a)}
`}function to(l,e){let o=l.onBeforeCompile;l.onBeforeCompile=(i,a)=>{o&&o(i,a),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos; attribute float aStage; varying float vStage; attribute float aKeep; varying float vKeep;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vStage = aStage; vKeep = aKeep;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",(e?`#define FORCE_CONCRETE
`:"")+Ao()+`#include <common>
`+no+`
float gRough = -1.0; float gMetal = -1.0; float gBump = 0.0;`).replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec3 P = vWPos;
        vec3 wN = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
        vec3 c = diffuseColor.rgb;
        float L = dot(c, vec3(0.2126, 0.7152, 0.0722));
        float up = abs(wN.y);
        bool brown = c.r > c.g * 1.25 && c.g > c.b * 1.15 && L > 0.05;
        bool green = c.g > c.r * 1.25 && c.g > c.b * 1.25;
        int st = int(vStage + 0.5);
        bool site = st == 5;
        #ifdef WHITE_TO_FACADE
        if (!site && st == 6 && L > 0.45 && up < 0.5 && vKeep < 0.5) { c = FACADE_C; diffuseColor.rgb = c; L = dot(c, vec3(0.2126, 0.7152, 0.0722)); }
        #endif
        #ifdef FORCE_CONCRETE
        bool conc = true;
        #elif defined(CONCRETE)
        bool conc = st == 7;
        #else
        bool conc = false;
        #endif
        if (conc) {
          // concreto aparente: manchas, poros e marcas de f\xF4rma
          float n1 = fbm(P * 0.9), n2 = vn(P * 14.0), n3 = vn(P * 70.0);
          vec3 base = mix(c, vec3(0.36, 0.355, 0.34), 0.8);
          base *= (0.80 + 0.36 * n1) * (0.93 + 0.14 * n2);
          float pores = smoothstep(0.80, 0.92, vn(P * 150.0)) * 0.35;
          float lines;
          if (up > 0.7) { vec2 q = P.xz / vec2(1.22, 2.44); vec2 g2 = abs(fract(q) - 0.5); lines = smoothstep(0.492, 0.5, max(g2.x, g2.y)); }
          else { vec3 a = normalize(vec3(-wN.z, 0.0, wN.x) + 1e-5); float al = dot(P, a);
            lines = max(smoothstep(0.485, 0.5, abs(fract(P.y / 0.61) - 0.5)), smoothstep(0.492, 0.5, abs(fract(al / 1.22) - 0.5)) * 0.8); }
          base *= 1.0 - 0.42 * lines - pores;
          base *= 0.94 + 0.12 * rh2(floor(vec2(P.y / 0.61, dot(P.xz, vec2(0.7, 0.7)) / 1.22)));
          diffuseColor.rgb = base;
          gRough = 0.9; gMetal = 0.0; gBump = 0.0035 * n3 - 0.004 * lines - 0.003 * pores;
        } else if (!site && (st == 2 || st == 0 || st == 4 || st == 6) && up > 0.22 && up < 0.97 && L < 0.32 && !brown && !green) {
          // telha shingle: fiadas ao longo da queda do telhado
          vec3 dn = normalize(vec3(wN.x, 0.0, wN.z) + 1e-5);
          vec3 sideV = vec3(-dn.z, 0.0, dn.x);
          float u = dot(P, sideV), v = P.y / max(sqrt(1.0 - up * up), 0.2);
          float row = floor(v / 0.2);
          float uu = u / 0.33 + 0.5 * mod(row, 2.0);
          vec2 cell = vec2(floor(uu), row);
          float t = rh2(cell);
          float gx = abs(fract(uu) - 0.5), gy = fract(v / 0.2);
          float seam = smoothstep(0.47, 0.5, gx) + (1.0 - smoothstep(0.0, 0.07, gy));
          #ifdef REMAP_FACADE
          vec3 slate = mix(ROOF_A, ROOF_B, t);
          #else
          vec3 slate = c * mix(0.75, 1.3, t);
          #endif
          slate *= 0.85 + 0.3 * vn(P * 9.0);
          diffuseColor.rgb = mix(slate, slate * 0.35, clamp(seam, 0.0, 1.0));
          gRough = 0.78 - 0.18 * t; gMetal = 0.0; gBump = 0.03 * clamp(seam, 0.0, 1.0) + 0.01 * vn(P * 40.0);
        } else if (brown) {
          // madeira: r\xE9guas com veio
          vec3 a = up > 0.7 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(-wN.z, 0.0, wN.x) + 1e-5);
          float along = up > 0.7 ? P.x : dot(P, a);
          float across = up > 0.7 ? P.z : P.y;
          float board = floor(across / 0.12);
          float t = rh2(vec2(board, 3.0));
          float grain = vn(vec3(along * 1.6, across * 60.0, board)) * 0.6 + vn(vec3(along * 0.4, across * 140.0, board)) * 0.4;
          float seam = 1.0 - smoothstep(0.0, 0.06, fract(across / 0.12));
          diffuseColor.rgb = c * (0.75 + 0.5 * grain) * (0.85 + 0.3 * t);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.4, seam);
          gRough = 0.55; gMetal = 0.0; gBump = 0.004 * grain + 0.01 * seam;
        } else if (!site && st != 3 && (L < 0.04 || (st == 1 && L < 0.09)) && !green) {
          // esquadria / metal escuro anodizado
          diffuseColor.rgb = vec3(0.06, 0.058, 0.055);
          gRough = 0.38; gMetal = 0.65; gBump = 0.0;
        } else if (green) {
          // grama: manchas grandes, tufos e pontos secos
          float n = fbm(P * 0.35), m = fbm(P * 1.9), b = vn(P * 38.0), d = vn(P * 7.0);
          vec3 g = c * (0.72 + 0.5 * n) * (0.85 + 0.3 * m) * (0.82 + 0.36 * b);
          g = mix(g, g * vec3(1.25, 1.1, 0.7), smoothstep(0.62, 0.8, d) * 0.5);
          #ifdef GRASS_K
          g *= GRASS_K;
          #endif
          diffuseColor.rgb = g;
          gRough = 0.97; gMetal = 0.0; gBump = 0.012 * b + 0.02 * m;
        } else if (site && L < 0.45 && up > 0.9) {
          // asfalto e cal\xE7ada: agregado fino
          float a1 = vn(P * 90.0), a2 = fbm(P * 0.8), a3 = rh(floor(P * 140.0));
          diffuseColor.rgb = c * (0.82 + 0.25 * a2) * (0.9 + 0.2 * a1) * (0.92 + 0.16 * step(0.93, a3));
          gRough = 0.93; gMetal = 0.0; gBump = 0.0015 * a1;
        } else if (L > 0.45) {
          // pintura clara / bordas de laje
          diffuseColor.rgb = c * (0.96 + 0.06 * vn(P * 18.0));
          gRough = 0.55; gMetal = 0.0; gBump = 0.001 * vn(P * 60.0);
        } else {
          // reboco texturizado (grafiato fino) e concreto
          float n1 = fbm(P * 2.3), n2 = vn(P * 55.0), n3 = vn(P * 160.0);
          // paleta dos renders: o reboco escuro do IFC vira o cinza quente da fachada
          #ifdef REMAP_FACADE
          if (!site && L < FACADE_L && up < 0.5) c = FACADE_C;
          #endif
          diffuseColor.rgb = c * (0.86 + 0.22 * n1) * (0.93 + 0.14 * n2);
          gRough = 0.9; gMetal = 0.0; gBump = 0.004 * n2 + 0.0025 * n3;
        }
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (gRough >= 0.0) roughnessFactor = gRough;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if (gMetal >= 0.0) metalnessFactor = gMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        // relevo: gradiente da altura em tela, como o bump map do three
        vec3 vSigmaX = dFdx(-vViewPosition), vSigmaY = dFdy(-vViewPosition);
        vec3 R1 = cross(vSigmaY, normal), R2 = cross(normal, vSigmaX);
        float fDet = dot(vSigmaX, R1);
        vec3 vGrad = sign(fDet) * (dFdx(gBump) * R1 + dFdy(gBump) * R2);
        if (abs(fDet) > 1e-9) normal = normalize(abs(fDet) * normal - vGrad);
      }`)};let r=l.customProgramCacheKey?l.customProgramCacheKey():"";l.customProgramCacheKey=()=>r+"-real1"+(e?"c":""),l.needsUpdate=!0}function ie(l){let e=l>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function vt(l,e,o,r){let i=l.attributes.position;for(let a=0;a<i.count;a++)r&&i.getY(a)<=r||i.setXYZ(a,i.getX(a)+(o()-.5)*e,i.getY(a)+(o()-.5)*e*.6,i.getZ(a)+(o()-.5)*e);return l}function pe(l){let e=l.index?l.toNonIndexed():l;for(let o of Object.keys(e.attributes))o!=="position"&&e.deleteAttribute(o);return e}function Eo(l){let e=ie(7),o=[],r=l?5:8;for(let a=0;a<r;a++){let n=a/r,s=1.05*(1-n)**.9+.08,c=.26*(1-n*.5),u=new Le(s,c,l?7:11,1,!0),p=u.attributes.position;for(let f=0;f<p.count;f++)if(p.getY(f)<0){let d=.75+.5*e();p.setXYZ(f,p.getX(f)*d,p.getY(f)-.04*e(),p.getZ(f)*d)}u.translate(0,.08+n*.86+c/2,0),u.rotateY(e()*6.28),o.push(pe(u))}let i=new Le(.1,.14,6);return i.translate(0,1,0),o.push(pe(i)),qe(o)}function _o(l){let e=ie(3),o=[],r=l?5:9;for(let i=0;i<r;i++){let a=.42+e()*.3,n=vt(new be(a,1),a*.35,e),s=e()*6.28,c=(e()-.35)*1.2,u=i===0?0:.45+e()*.25;n.translate(Math.cos(s)*u*Math.cos(c),Math.sin(c)*u*.7,Math.sin(s)*u*Math.cos(c)),o.push(pe(n))}return qe(o)}function Ro(l){let e=ie(11),o=[],r=l?2:3,i=l?7:11;for(let n=0;n<r;n++){let s=.95-n*.28,c=-.12+n*.13,u=i-n*2;for(let p=0;p<u;p++){let f=p/u*6.28+e()*.4+n,d=vt(new be(.26-n*.03,1),.08,e);d.scale(1,.42,1),d.translate(Math.cos(f)*s,c+(e()-.5)*.05,Math.sin(f)*s),o.push(pe(d));let h=new Dt(.025,.035,s,4,1,!0);h.rotateZ(Math.PI/2-.25),h.translate(s/2,c-.06,0),h.rotateY(-f),o.push(pe(h))}}let a=vt(new be(.3,1),.08,e);return a.scale(1,.4,1),a.translate(0,.16,0),o.push(pe(a)),qe(o)}var Po=`
#include <color_fragment>
{
  vec3 P = vWPos;
  float n1 = fbm(P * 0.9), n2 = vn(P * 6.0), n3 = vn(P * 22.0);
  vec3 c0 = diffuseColor.rgb;
  vec3 c = c0 * (0.68 + 0.55 * n1) * (0.8 + 0.4 * n2);
  c = mix(c, c * vec3(1.18, 1.12, 0.72), smoothstep(0.55, 0.85, n2) * 0.35);
  c *= 0.78 + 0.32 * n3;
  diffuseColor.rgb = c;
}`;function oo(l){let e=l.onBeforeCompile;l.onBeforeCompile=(r,i)=>{e&&e(r,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <fog_vertex>",`#include <fog_vertex>
#ifdef USE_INSTANCING
vWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+no.replace("varying float vStage; varying float vKeep;","")).replace("#include <color_fragment>",Po).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = 0.85;`)};let o=l.customProgramCacheKey?l.customProgramCacheKey():"";l.customProgramCacheKey=()=>o+"-foliage1",l.needsUpdate=!0}function wo(l,e){let o={cone:Eo(e),ico:_o(e),cyl:Ro(e)},r=new Set;l.traverse(i=>{if(!i.isInstancedMesh)return;let a=i.geometry.type,n=i.geometry.parameters||{},s=null;a==="ConeGeometry"&&n.height===1?s=o.cone:a==="IcosahedronGeometry"&&n.radius===1?s=o.ico:a==="CylinderGeometry"&&n.radiusTop===1&&Math.abs(n.height-.35)<1e-6&&(s=o.cyl),s&&(i.geometry=s,r.has(i.material)||(oo(i.material),r.add(i.material)))}),l.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||!i.material||!i.material.color)return;let a=i.material.color.getHex();(a===2902576||a===3824698)&&!r.has(i.material)&&(oo(i.material),r.add(i.material))})}function ro(l){let o=document.createElement("canvas");o.width=o.height=256;let r=o.getContext("2d"),i=ie(l==="leaf"?21:37);if(l==="leaf"){let n=[];for(let s=0;s<520;s++){let c=i()*6.283,u=Math.sqrt(i())*108;n.push({x:128+Math.cos(c)*u,y:128+Math.sin(c)*u*.92,v:95+i()*160,s:4.5+i()*5.5,rot:i()*3.14})}n.sort((s,c)=>s.v-c.v);for(let s of n)r.save(),r.translate(s.x,s.y),r.rotate(s.rot),r.fillStyle=`rgb(${s.v*.86|0},${s.v|0},${s.v*.7|0})`,r.beginPath(),r.ellipse(0,0,s.s,s.s*.5,0,0,6.283),r.fill(),r.restore()}else{r.lineCap="round";let n=(s,c,u,p,f,d)=>{let h=Math.hypot(u-s,p-c)/2.6,g=u-s,M=p-c,S=Math.hypot(g,M),C=g/S,T=M/S;for(let x=0;x<h;x++){let y=x/h,_=s+g*y,R=c+M*y,P=f*(1-.65*y)*(.75+.5*i());for(let v of[-1,1]){let m=v*(.9+.35*i()),b=C*Math.cos(m)-T*Math.sin(m),E=C*Math.sin(m)+T*Math.cos(m),A=105+i()*150;r.strokeStyle=`rgb(${A*.8|0},${A|0},${A*.74|0})`,r.lineWidth=d,r.beginPath(),r.moveTo(_,R),r.lineTo(_+b*P,R+E*P),r.stroke()}}r.strokeStyle="rgb(96,80,60)",r.lineWidth=d+1,r.beginPath(),r.moveTo(s,c),r.lineTo(u,p),r.stroke()};n(128,252,128,8,34,2.2);for(let s=0;s<7;s++){let c=225-s*30,u=100-s*11;n(128,c,128-u,c-46,20,1.8),n(128,c,128+u,c-46,20,1.8)}}r.fillStyle="rgb(88,104,72)";for(let[n,s]of[[0,0],[246,0],[0,246],[246,246]])r.fillRect(n,s,10,10);let a=new At(o);return a.colorSpace=jt,a.anisotropy=4,a}function Mt(l){let e=[],o=[],r=[];l((s,c,u,p)=>{let f=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,-1,0,0],[1,1,1,1],[-1,1,0,1]];for(let[d,h,g,M]of f){let S=[s[0]+c[0]*d+u[0]*h,s[1]+c[1]*d+u[1]*h,s[2]+c[2]*d+u[2]*h];e.push(...S);let C=p(S),T=Math.hypot(...C)||1;o.push(C[0]/T,C[1]/T,C[2]/T),r.push(g,M)}},(s,c)=>{let p=(s.index?s.toNonIndexed():s).attributes.position;for(let f=0;f<p.count;f++){let d=[p.getX(f),p.getY(f),p.getZ(f)];e.push(...d);let h=c(d),g=Math.hypot(...h)||1;o.push(h[0]/g,h[1]/g,h[2]/g),r.push(.015,.015)}});let n=new ae;return n.setAttribute("position",new J(e,3)),n.setAttribute("normal",new J(o,3)),n.setAttribute("uv",new J(r,2)),n.computeBoundingBox(),n.computeBoundingSphere(),n}var io=(l,e)=>[l[1]*e[2]-l[2]*e[1],l[2]*e[0]-l[0]*e[2],l[0]*e[1]-l[1]*e[0]],je=l=>{let e=Math.hypot(...l)||1;return[l[0]/e,l[1]/e,l[2]/e]};function Do(l){let e=ie(5),o=l?22:44;return Mt((r,i)=>{i(new be(.5,1),a=>a);for(let a=0;a<o;a++){let n=je([e()-.5,e()-.35,e()-.5]),s=.3+.55*e(),c=[n[0]*s,n[1]*s*.8,n[2]*s],u=je(io(n,je([e()-.5,e()-.5,e()-.5]))),p=je(io(n,u)),f=.36+.2*e(),d=.5,h=[u[0]*f,u[1]*f,u[2]*f],g=[(p[0]+n[0]*d)*f,(p[1]+n[1]*d)*f,(p[2]+n[2]*d)*f];r(c,h,g,M=>[M[0],M[1]+.25,M[2]])}})}function Bo(l){let e=ie(9),o=l?7:12,r=l?6:9;return Mt((i,a)=>{let n=new Le(.22,1,6,1,!0);n.translate(0,.52,0),a(n,c=>[c[0],.25,c[2]]);for(let c=0;c<o;c++){let u=c/o,p=.1+.86*u,f=1*(1-u)**.85+.1;for(let d=0;d<r;d++){let h=d/r*6.283+c*.9+e()*.5,g=[Math.cos(h),-.05-.06*e(),Math.sin(h)],M=f*.62,S=[g[0]*f*.5,g[1]*f*.5,g[2]*f*.5],C=[-Math.sin(h)*M,0,Math.cos(h)*M];i([S[0],p+S[1],S[2]],C,S,T=>[g[0]*.6,1,g[2]*.6])}}let s=.16;i([0,1,0],[s,0,0],[0,s,0],()=>[0,1,0]),i([0,1,0],[0,0,s],[0,s,0],()=>[0,1,0])})}function Fo(l){let e=ie(13);return Mt(o=>{for(let[r,i,a,n]of[[l?8:13,1.08,-.1,.1],[l?6:9,.72,.06,.22],[l?4:6,.42,.16,.4]])for(let s=0;s<r;s++){let c=s/r*6.283+e()*.35+i,u=[Math.cos(c),n*.35,Math.sin(c)],p=i*.52,f=[u[0]*i*.5,u[1]*i*.5,u[2]*i*.5],d=[-Math.sin(c)*p,0,Math.cos(c)*p];o([f[0],a+f[1],f[2]],d,f,()=>[u[0]*.3,1,u[2]*.3])}})}function Go(l,e){let o=ro("leaf"),r=ro("needle"),i=(n,s)=>{let c=new It({map:n,alphaTest:.38,side:ct,roughness:.92,metalness:0,color:new N(s,s,s*.9)});return c.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`float fdKeep = 1.0;
#include <normal_fragment_begin>`).replace(/float faceDirection = gl_FrontFacing \? 1\.0 : - 1\.0;/,"float faceDirection = 1.0;")},c.customProgramCacheKey=()=>"cards1",[c,new Ut({depthPacking:Ht,map:n,alphaTest:.38,side:ct})]},a={cone:[Bo(e),...i(r,2.3)],ico:[Do(e),...i(o,1.7)],cyl:[Fo(e),...i(r,2.3)]};l.traverse(n=>{if(!n.isInstancedMesh)return;let s=n.geometry.type,c=n.geometry.parameters||{},u=null;s==="ConeGeometry"&&c.height===1?u=a.cone:s==="IcosahedronGeometry"&&c.radius===1?u=a.ico:s==="CylinderGeometry"&&c.radiusTop===1&&Math.abs(c.height-.35)<1e-6&&(u=a.cyl),u&&(n.geometry=u[0],n.material=u[1],n.customDepthMaterial=u[2],n.castShadow=!0,n.receiveShadow=!0)})}function Lo(l){let e=l.onBeforeCompile;l.onBeforeCompile=(r,i)=>{e&&e(r,i),r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    { vec3 vd = normalize(vViewPosition); vec3 gn = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
      float fr = pow(1.0 - abs(dot(vd, gn)), 3.0);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.035, 0.05, 0.06), 0.55);
      diffuseColor.a = max(diffuseColor.a, 0.5 + 0.45 * fr); }`)};let o=l.customProgramCacheKey?l.customProgramCacheKey():"";l.customProgramCacheKey=()=>o+"-glass2",l.needsUpdate=!0}(async function(){if(await bo(),ao)return;let e=window.__app,o=e.renderer,r=e.scene,i=e.camera,a=()=>window.__invalidate&&window.__invalidate();o.toneMapping=Ie;let n=new G({side:bt,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:new B(0,1,0)},zen:{value:new N(6262730)},hor:{value:new N(13885676)},glow:{value:new N(16773590)},k:{value:1},night:{value:0},clouds:{value:j?1:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize((modelMatrix * vec4(position, 0.0)).xyz); vec4 p = projectionMatrix * viewMatrix * vec4((modelMatrix * vec4(position, 1.0)).xyz, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 sunDir, zen, hor, glow; uniform float k, night, clouds; varying vec3 vDir;
      float hs(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vn3(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hs(i), hs(i + vec3(1,0,0)), f.x), mix(hs(i + vec3(0,1,0)), hs(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hs(i + vec3(0,0,1)), hs(i + vec3(1,0,1)), f.x), mix(hs(i + vec3(0,1,1)), hs(i + vec3(1,1,1)), f.x), f.y), f.z); }
      float stars(vec3 d, float sc, float th){ vec3 q = d * sc; vec3 g = floor(q); float r = hs(g + 13.7);
        vec3 c = vec3(hs(g + 1.3), hs(g + 7.1), hs(g + 3.9)) * 0.6 + 0.2;
        float dist = length(fract(q) - c);
        return step(th, r) * smoothstep(0.22, 0.0, dist) * (0.35 + 1.6 * fract(r * 97.31)); }
      void main(){ vec3 d = normalize(vDir); float h = max(d.y, 0.0);
        if (night > 0.5) {
          // c\xE9u noturno: degrad\xEA azul-escuro, Via L\xE1ctea discreta e estrelas
          vec3 c = mix(vec3(0.0042, 0.0075, 0.0170), vec3(0.0006, 0.0010, 0.0032), pow(h, 0.55));
          vec3 axis = normalize(vec3(0.45, 0.35, 0.82));
          float band = exp(-pow(dot(d, axis) / 0.16, 2.0)) * (0.35 + 0.65 * vn3(d * 9.0)) * (0.5 + 0.5 * vn3(d * 30.0));
          c += vec3(0.020, 0.022, 0.032) * band;
          float st = stars(d, 220.0, 0.972) + 0.7 * stars(d, 480.0, 0.975) + band * 0.9 * stars(d, 900.0, 0.94);
          vec3 tint = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.92, 0.8), hs(floor(d * 260.0) + 5.0));
          c += tint * st * 0.9 * smoothstep(0.0, 0.12, d.y);
          c = mix(c, vec3(0.0034, 0.0068, 0.0170), smoothstep(0.10, -0.02, d.y));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
          return;
        }
        vec3 c = mix(hor, zen, pow(h, 0.45));
        float s = max(dot(d, normalize(sunDir)), 0.0);
        c += glow * (pow(s, 12.0) * 0.35 + pow(s, 400.0) * 1.5);
        if (clouds > 0.5 && d.y > 0.0) {
          // nuvens altas e esparsas
          vec2 q = d.xz / (d.y + 0.18) * 1.1;
          float n = 0.5 * vn3(vec3(q, 3.7)) + 0.25 * vn3(vec3(q * 2.1, 9.1)) + 0.125 * vn3(vec3(q * 4.3, 1.3)) + 0.0625 * vn3(vec3(q * 8.7, 5.5));
          float cl = smoothstep(0.50, 0.74, n / 0.9375) * smoothstep(0.03, 0.3, d.y);
          vec3 cc = mix(vec3(0.80, 0.84, 0.90), vec3(1.0, 0.99, 0.97), smoothstep(0.55, 0.8, n / 0.9375)) + glow * 0.3 * pow(s, 5.0);
          c = mix(c, cc, cl * 0.8);
        }
        c = mix(c, hor * 0.85, smoothstep(0.0, -0.25, d.y));
        gl_FragColor = vec4(c * k, 1.0);
        #include <colorspace_fragment>
      }`}),s=new se(new ht(1,32,16),n);s.scale.setScalar(1500),s.frustumCulled=!1,s.raycast=()=>{},s.renderOrder=-10,s.onBeforeRender=(v,m,b)=>s.position.copy(b.position),r.add(s);let c={sunPosition:n.uniforms.sunDir},u=new Vt(o),p=new Kt,f=new se(new ht(50,32,16),n.clone());f.material.uniforms.k.value=1,p.add(f);let d=new se(new _t(49,32),new Ne({color:3820076}));d.rotation.x=-Math.PI/2,d.position.y=-2,p.add(d);let h=null,g=new B(9,9,9),M={lajes:7,pilares:7,vigas:7,blocos:7,estacas:7,baldrame:7,esquadrias:1,cobertura:2,fachada:3,fachadaLaje:3,reboco:6,alvenaria:4,acabamentos:4,terreno:5,entorno:5,implantacao:5,rua:5,vizinhos:5};for(let v of e.groups){let m=v.geometry,b=m.attributes.position.count,E=v.userData.bldg==="SITE"?5:M[v.userData.stage]||0;m.setAttribute("aStage",new ye(new Float32Array(b).fill(E),1));let A=new Float32Array(b);if(E===6){let L=m.attributes.position,H=m.index,k=new Uint8Array(b);for(let F=0;F<H.count;F+=3){let X=H.getX(F),K=H.getX(F+1),w=H.getX(F+2),W=[L.getY(X),L.getY(K),L.getY(w)];Math.max(...W)-Math.min(...W)>.9&&(k[X]=k[K]=k[w]=1)}for(let F=0;F<b;F++)A[F]=k[F]?0:1}m.setAttribute("aKeep",new ye(A,1))}to(e.mats.opaque),j&&e.mats.concretoBorda&&(to(e.mats.concretoBorda,!0),e.mats.concretoBorda.emissive.setHex(0));for(let v of e.groups){let m=v.material;v.userData.glass&&m&&(m.roughness=.02,m.metalness=.1,m.envMapIntensity=j?2.4:1.6,m.needsUpdate=!0,j&&!m.__g2&&(m.__g2=1,Lo(m)))}e.ground.material.roughness=1,!fe.has("semveg")&&!(window.__realismCfg||{}).semVeg&&(j?Go(r,xt):wo(r,xt)),j&&gt&&(o.shadowMap.type=Ot,e.sun.shadow.radius=2.5,r.traverse(v=>{v.material&&(Array.isArray(v.material)?v.material:[v.material]).forEach(m=>{m.needsUpdate=!0})}));let S=null,C=null,T=null,x=new D;if(gt){o.getSize(x);let v=o.getPixelRatio(),m=new V(x.x*v,x.y*v,{type:z,samples:4});S=new Oe(o,m),S.addPass(new Ve(r,i)),C=new we(r,i,x.x,x.y),C.normalMaterial.flatShading=!0,C.normalMaterial.needsUpdate=!0,C.updateGtaoMaterial({radius:.4,distanceExponent:1,thickness:1,scale:1,samples:12}),C.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),C.blendIntensity=.75,fe.has("nogtao")||S.addPass(C),j&&(T=new ue(new D(x.x,x.y),.3,.6,.6),T.enabled=!1,S.addPass(T)),S.addPass(new We),j&&S.addPass(new ce({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 p = vUv - 0.5; float v = smoothstep(0.85, 0.25, length(p * vec2(1.0, 0.85)));
          vec3 g = c.rgb; float l = dot(g, vec3(0.299, 0.587, 0.114)); g = mix(vec3(l), g, 1.06); g = (g - 0.5) * 1.05 + 0.5; g *= mix(0.82, 1.0, v);
          gl_FragColor = vec4(g, c.a); }`}))}let y=new B,_=0,R=0,P=0;window.__realRender=()=>{P<3&&++P===3&&requestAnimationFrame(()=>re());let v=document.body.classList.contains("night");if(y.copy(e.sun.position).sub(e.sun.target.position).normalize(),s.visible=!0,n.uniforms.night.value=v?1:0,v&&(r.background=null),v)r.environment=h?h.texture:null,r.environmentIntensity=.06;else{r.background=null,c.sunPosition.value.copy(y),r.fog&&r.fog.color.copy(n.uniforms.hor.value),y.distanceTo(g)>.02&&(g.copy(y),f.material.uniforms.sunDir.value.copy(y),h&&h.dispose(),h=u.fromScene(p,.04),r.environment=h.texture);let m=Lt.clamp(y.y*3,0,1);r.environmentIntensity=.45+.35*m,o.toneMappingExposure=.95+.15*m}S?(o.getSize(x),(x.x!==_||x.y!==R)&&(_=x.x,R=x.y,S.setPixelRatio(o.getPixelRatio()),S.setSize(x.x,x.y)),C.enabled=!0,T&&(T.enabled=v),S.render()):o.render(r,i)},window.__realism={sky:s,gtao:C,composer:S,HQ:gt},a(),setTimeout(a,300),setTimeout(a,600),setTimeout(()=>re(),4e3)})().catch(l=>{console.error(l),re()});})();

// Maquete Viva — balão ao passar o mouse na unidade: número, área e valor
(() => {
  const S = window.__SNAP || {}, cfg = JSON.parse(document.getElementById('cfg').textContent);
  const LBL = { disponivel: 'Disponível', reservada: 'Reservada', vendida: 'Vendida' };
  const nf = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  window.__tipUnit = (id) => {
    // no link publicado os dados ao vivo já estão em __app.cfg.unidades; no HTML antigo (sem cfg no gancho) vêm do __SNAP
    const live = window.__app && window.__app.cfg && window.__app.cfg.unidades && window.__app.cfg.unidades[id];
    const t = live || (S.tab || {})[id] || {}, u = (cfg.unidades || {})[id] || {};
    const st = (live && live.status) || ((S.st || {})[id] || {}).status || u.status, area = t.area || u.area;
    const l = ['Apto ' + id.split('AP')[1]];
    if (area) l.push(nf(area, 2) + ' m²');
    l.push(st !== 'vendida' && t.valor ? 'R$ ' + nf(t.valor, 2) : (LBL[st] || ''));
    return l.filter(Boolean).join('\n');
  };
  const css = document.createElement('style');
  css.textContent = '#tip{background:#0b0b0c;color:#fff;font:500 12.5px/1.45 var(--f-body,sans-serif);padding:8px 11px;border-radius:8px;white-space:pre-line;box-shadow:0 6px 18px rgba(0,0,0,.35)}#tip::first-line{font-weight:700;font-size:14px}';
  document.head.appendChild(css);
  const tip = document.getElementById('tip'), esp = document.getElementById('espelho');
  if (!tip || !esp) return;
  esp.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const c = e.target.closest('.cell[data-id]');
    if (!c) { tip.hidden = true; return; }
    tip.textContent = window.__tipUnit(c.dataset.id); tip.hidden = false;
    tip.style.left = '0'; tip.style.top = '0';
    tip.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 12}px)`;
  });
  esp.addEventListener('pointerleave', () => { tip.hidden = true; });
})();

// Maquete Viva — imagens internas por apartamento e áreas comuns (obra.json > fotos / fotosComum).
// window.__FOTOS = { 'A-AP104': [{ img, nome, x, y, az, fov }] }  x,y = posição na planta (0–1); az = direção em graus (0 = para cima, 90 = direita).
(function () {
  const F = window.__FOTOS || {}, C = window.__FOTOS_COMUM;
  const $ = (s) => document.querySelector(s);
  // planta onde o ângulo de visão é desenhado: painel de plantas (#pl-dock) quando existir; senão, a miniatura da ficha
  const DOCK = !!document.getElementById('pd-apto');
  const PB = DOCK ? '#pd-apto' : '#f-pl-img', PD = DOCK ? '#pl-dock' : '#f-planta', PLV = DOCK ? '#pd-lv' : '#f-pl-lv';
  const CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 4 7.500 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.500L15 4H9Zm3 5a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9Z"/></svg>';
  const CAM_O = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 8.500a2 2 0 0 1 2-2h2.600l1.400-2h6l1.400 2H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="12.700" r="3.400"/></svg>';
  const css = document.createElement('style');
  css.textContent = `
  #espelho .cell{position:relative;height:42px;padding:0 0 13px}
  .cell .fcam{position:absolute;left:50%;bottom:4px;width:12px;height:12px;margin-left:-6px;color:#111;pointer-events:none}
  .cell[data-status="reservada"] .fcam{color:#2b1c00}
  .cell .fcam svg{display:block;width:100%;height:100%}
  #pd-apto,#f-pl-img{position:relative}
  .fov-layer{position:absolute;pointer-events:none}
  .fov-layer svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .fov-pin{position:absolute;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;background:#e8893a;border:1.5px solid #fff;color:#fff;display:grid;place-items:center;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.4);padding:0}
  .fov-pin svg{width:7px;height:7px}
  .fov-pin::after{content:'';position:absolute;inset:-10px;border-radius:50%}
  .fov-pin:hover,.fov-pin:focus-visible{transform:scale(1.2)}
  #foto-card{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(10,16,24,.55);padding:16px}
  #foto-card[hidden]{display:none!important}
  #foto-card figure{margin:0;background:var(--panel-solid,#fafcfa);border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.4);padding:8px;max-width:min(94vw,1200px)}
  #foto-card img{display:block;max-width:100%;max-height:calc(100vh - 110px);border-radius:8px}
  #foto-card figcaption{display:flex;align-items:center;gap:10px;padding:7px 4px 1px 6px;font-size:13px;color:var(--fg,#17211d)}
  #foto-card figcaption span{color:var(--muted,#5a6862);font-size:11.5px;margin-right:auto}
  #foto-card button{border:0;background:var(--chip,#e3e9e5);border-radius:7px;width:30px;height:30px;font-size:18px;cursor:pointer;color:inherit}
  .pd-fnote{color:#e8893a;font-weight:600}
  #espelho .cell.comum{background:none;border:1px solid var(--fg,#111);color:var(--fg,#111);cursor:pointer;display:block;text-align:center;line-height:27px;box-sizing:border-box;font:500 11.5px var(--f-mono,monospace);line-height:27px}
  #espelho .cell.comum .fcam{color:var(--fg,#111)}
  #espelho .cell.comum:hover,#espelho .cell.comum:focus-visible{outline:2px solid var(--fg,#111);outline-offset:1px}
  #comum-card{position:fixed;inset:0;z-index:29;display:flex;align-items:center;justify-content:center;background:rgba(10,16,24,.55);padding:12px}
  #comum-card[hidden]{display:none!important}
  #comum-card figure{margin:0;background:var(--panel-solid,#fafcfa);border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.4);padding:8px;max-width:96vw}
  #comum-card figcaption{display:flex;align-items:center;gap:10px;padding:1px 4px 7px 6px;font-size:13px;color:var(--fg,#17211d)}
  #comum-card figcaption span{color:#e8893a;font-size:11.5px;font-weight:600;margin-right:auto}
  #comum-card button{border:0;background:var(--chip,#e3e9e5);border-radius:7px;width:30px;height:30px;font-size:18px;cursor:pointer;color:inherit}
  #comum-card .cm-tabs[hidden]{display:none}
  #comum-card .cm-tabs{display:flex;gap:4px;font-style:normal}
  #comum-card .cm-tab{width:auto;height:26px;padding:0 10px;font:500 12px var(--f-body,sans-serif);border-radius:13px}
  #comum-card .cm-tab[aria-pressed="true"]{background:var(--fg,#17211d);color:var(--panel-solid,#fff)}
  #comum-card figcaption{flex-wrap:wrap}
  #comum-card .cm-wrap{position:relative;line-height:0;text-align:center}
  #comum-card .cm-wrap>img{display:block;max-width:100%;max-height:calc(100vh - 90px);border-radius:8px}`;
  document.head.appendChild(css);

  // 1) câmera no quadrado do espelho
  function markCells() {
    document.querySelectorAll('#espelho .cell[data-id]').forEach((c) => {
      const has = !!(F[c.dataset.id] && F[c.dataset.id].length);
      const cur = c.querySelector('.fcam');
      if (has && !cur) { const s = document.createElement('span'); s.className = 'fcam'; s.innerHTML = CAM_O; c.appendChild(s); c.title = (c.title ? c.title + ' · ' : '') + 'tem imagens internas'; }
      if (!has && cur) cur.remove();
    });
    if (C && C.plantas && C.plantas.length) {
      const prev = document.querySelector('#espelho .cell[data-id="' + C.apos + '"]'), sp = prev && prev.nextElementSibling;
      if (sp && sp.classList.contains('empty')) {
        sp.className = 'cell comum'; sp.textContent = C.sigla; sp.setAttribute('role', 'button'); sp.tabIndex = 0; sp.title = C.titulo + ' · imagens';
        const s = document.createElement('span'); s.className = 'fcam'; s.innerHTML = CAM_O; sp.appendChild(s);
        sp.addEventListener('click', openComum);
        sp.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openComum(); } });
      }
    }
  }
  // 2) ângulo de visão na planta do apartamento
  const card = document.createElement('div');
  card.id = 'foto-card'; card.hidden = true;
  card.innerHTML = '<figure><img alt=""><figcaption><b></b><span></span><button type="button" aria-label="Fechar">×</button></figcaption></figure>';
  document.body.appendChild(card);
  card.addEventListener('click', (e) => { if (e.target === card || e.target.closest('button')) card.hidden = true; });
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!card.hidden) card.hidden = true; else if (cm) cm.hidden = true; });
  // áreas comuns: planta do térreo com os pontos de vista
  let cm = null;
  function openComum() {
    if (!cm) {
      cm = document.createElement('div'); cm.id = 'comum-card'; cm.hidden = true;
      cm.innerHTML = '<figure><figcaption><b></b><i class="cm-tabs"></i><span>toque na câmera para ver a imagem</span><button type="button" aria-label="Fechar">×</button></figcaption><div class="cm-wrap"><img alt=""></div></figure>';
      document.body.appendChild(cm);
      cm.addEventListener('click', (e) => { if (e.target === cm || e.target.closest('figcaption>button')) cm.hidden = true; });
      cm.querySelector('b').textContent = C.titulo;
      const tabs = cm.querySelector('.cm-tabs');
      tabs.hidden = C.plantas.length < 2; tabs.innerHTML = C.plantas.map((p, i) => `<button type="button" class="cm-tab" data-i="${i}">${p.nome}</button>`).join('');
      tabs.addEventListener('click', (e) => { const b = e.target.closest('.cm-tab'); if (b) setComum(+b.dataset.i); });
      cm.querySelector('img').addEventListener('load', drawComum);
      setComum(0);
    }
    cm.hidden = false; setTimeout(drawComum, 30);
  }
  let cmI = 0;
  function setComum(i) {
    cmI = i; const p = C.plantas[i], im = cm.querySelector('.cm-wrap img');
    cm.querySelectorAll('.cm-tab').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    cm.querySelectorAll('.fov-layer').forEach((n) => n.remove());
    im.alt = 'Planta · ' + p.nome; im.src = p.planta; setTimeout(drawComum, 30);
  }
  function drawComum() {
    if (!cm || cm.hidden) return;
    const wrap = cm.querySelector('.cm-wrap'), im = wrap.querySelector('img');
    wrap.querySelectorAll('.fov-layer').forEach((n) => n.remove());
    if (!im.naturalWidth || !im.complete) return;
    const layer = fovLayer(C.plantas[cmI].fotos, im.clientWidth, im.clientHeight, C.titulo);
    layer.style.cssText = 'left:0;top:0;width:' + im.clientWidth + 'px;height:' + im.clientHeight + 'px';
    wrap.appendChild(layer);
  }
  function openFoto(f, sub) {
    card.querySelector('img').src = f.img; card.querySelector('img').alt = f.nome;
    card.querySelector('b').textContent = f.nome; card.querySelector('span').textContent = sub + ' · imagem ilustrativa';
    card.hidden = false;
  }
  function fovLayer(list, w, h, sub) {
    const layer = document.createElement('div'); layer.className = 'fov-layer';
    let svg = `<svg viewBox="0 0 ${w} ${h}"><defs><radialGradient id="fovg" gradientUnits="userSpaceOnUse" r="1"><stop offset="0" stop-color="#e8893a" stop-opacity=".75"/><stop offset="1" stop-color="#e8893a" stop-opacity=".08"/></radialGradient></defs>`;
    list.forEach((f, i) => {
      const x = f.x * w, y = f.y * h, len = (f.alcance || 0.3) * w, a = (f.az - 90) * Math.PI / 180, hf = (f.fov || 60) * Math.PI / 360;
      const p1 = [x + Math.cos(a - hf) * len, y + Math.sin(a - hf) * len], p2 = [x + Math.cos(a + hf) * len, y + Math.sin(a + hf) * len];
      svg += `<g transform="translate(${x} ${y}) scale(${len})"><path d="M0 0 L${(p1[0] - x) / len} ${(p1[1] - y) / len} A1 1 0 0 1 ${(p2[0] - x) / len} ${(p2[1] - y) / len} Z" fill="none" stroke="#ffffff" stroke-width="${0.7 / len}" stroke-opacity=".55"/></g>`;
    });
    layer.innerHTML = svg + '</svg>';
    list.forEach((f) => {
      const b = document.createElement('span'); b.className = 'fov-pin'; b.setAttribute('role', 'button'); b.tabIndex = 0; b.title = 'Ver imagem: ' + f.nome;
      b.style.left = f.x * w + 'px'; b.style.top = f.y * h + 'px'; b.innerHTML = CAM;
      const go = (e) => { e.stopPropagation(); e.preventDefault(); openFoto(f, sub); };
      b.addEventListener('click', go); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') go(e); });
      layer.appendChild(b);
    });
    return layer;
  }
  function drawFov() {
    const btn = $(PB); if (!btn) return;
    btn.querySelectorAll('.fov-layer').forEach((n) => n.remove());
    const note = $(PD + ' .pd-note'); if (note) note.querySelectorAll('.pd-fnote').forEach((n) => n.remove());
    const st = window.__app && window.__app.state, id = st && st.selected;
    const lv = $(PLV), bs = lv && !lv.hidden ? [...lv.querySelectorAll('button')] : [], nv = Math.max(0, bs.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));
    const list = id && F[id] && F[id].filter((f) => (f.nivel || 0) === nv);
    const img = btn.querySelector('img');
    if (!list || !list.length || !img || !img.naturalWidth || ($(PD) && $(PD).hidden)) return;
    // retângulo real da imagem dentro do botão (object-fit: contain)
    const bw = img.clientWidth, bh = img.clientHeight, k = Math.min(bw / img.naturalWidth, bh / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    const layer = fovLayer(list, w, h, 'Apto ' + id.split('AP')[1]);
    layer.style.cssText = `left:${img.offsetLeft + (bw - w) / 2}px;top:${img.offsetTop + (bh - h) / 2}px;width:${w}px;height:${h}px`;
    btn.appendChild(layer);
    if (note) { const s = document.createElement('span'); s.className = 'pd-fnote'; s.textContent = ' · toque na câmera para ver a imagem daquele ponto'; note.appendChild(s); }
  }
  function start() {
    markCells();
    const esp = $('#espelho'); if (esp) new MutationObserver(markCells).observe(esp, { childList: true });
    const dock = $(PD), img = $(PB + ' img');
    if (dock) new MutationObserver(() => setTimeout(drawFov, 60)).observe(dock, { attributes: true, attributeFilter: ['hidden'] });
    const lvb = $(PLV); if (lvb) lvb.addEventListener('click', () => setTimeout(drawFov, 150));
    if (img) { img.addEventListener('load', drawFov); new MutationObserver(() => setTimeout(drawFov, 60)).observe(img, { attributes: true, attributeFilter: ['src'] }); }
    addEventListener('resize', () => setTimeout(() => { drawFov(); drawComum(); }, 80));
  }
  (function wait() { window.__ready && window.__app ? start() : setTimeout(wait, 200); })();
})();

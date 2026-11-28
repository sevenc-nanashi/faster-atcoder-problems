// ==UserScript==
// @name         Faster AtCoder Problems
// @version      0.1.0
// @author       Nanashi. <sevenc7c.com>
// @description  Make AtCoder Problems' table much faster.
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/sevenc-nanashi/faster-atcoder-problems/built/faster-atcoder-problems.user.js
// @match        https://kenkoooo.com/atcoder/*
// @sandbox      raw
// @inject-into  page
// @run-at       document-start
// ==/UserScript==

(function() {
	"use strict";
	function createNodeList(nodes) {
		const list = {
			length: nodes.length,
			item(index) {
				return nodes[index] || null;
			},
			forEach(callback, thisArg) {
				nodes.forEach((value) => callback.call(thisArg, value, nodes.indexOf(value), list), thisArg);
			},
			[Symbol.iterator]() {
				return nodes[Symbol.iterator]();
			},
			entries() {
				return nodes.entries();
			},
			keys() {
				return nodes.keys();
			},
			values() {
				return nodes.values();
			}
		};
		for (const [key, value] of nodes.entries()) list[key] = value;
		return list;
	}
	var originalQuery = document.querySelectorAll.bind(document);
	var emptyNodeList = createNodeList([]);
	var fastPath = new Map();
	document.querySelectorAll = (...args) => {
		if (args.length === 1 && args[0].startsWith("DifficultyCircle-")) return emptyNodeList;
		if (args.length === 1 && args[0].startsWith("#DifficultyCircle-")) {
			const id = args[0].slice(1);
			const elem = fastPath.get(id);
			if (elem?.isConnected) return createNodeList([elem]);
			const elements = [...document.getElementsByClassName("difficulty-circle"), ...document.getElementsByClassName("difficulty-unavailable-circle")].flat();
			let foundElem = null;
			for (const elem of elements) {
				const elemId = elem.id;
				if (elemId) {
					fastPath.set(elemId, elem);
					if (elemId === id) foundElem = elem;
				}
			}
			if (foundElem) return createNodeList([foundElem]);
		}
		return originalQuery(...args);
	};
})();
